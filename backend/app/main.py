import os
import json
import logging
import asyncio
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from sse_starlette.sse import EventSourceResponse
from dotenv import load_dotenv

# Load Environment variables
load_dotenv()

# Setup logging
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s"
)
logger = logging.getLogger("server")

# Import LangGraph application and schemas
from app.graph import agent_graph
from app.schemas import GenerateRequest, GenerateResponse

app = FastAPI(
    title="Multi-Agent CodeGen & QA API Service",
    description="Stateful self-correcting agent workflow backend powered by LangGraph.",
    version="1.0.0"
)

# CORS configurations for local frontend interaction
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Adjust for production deployments
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/api/generate-code", response_model=GenerateResponse)
async def generate_code(request: GenerateRequest):
    """
    Synchronous REST API endpoint. Initiates the multi-agent code generation,
    evaluation, and self-correction loop, returning the final validated state.
    """
    logger.info(f"Received generation request: Task='{request.task}'")
    try:
        # Initialize LangGraph state dict
        initial_state = {
            "task": request.task,
            "generated_code": "",
            "documentation": "",
            "validation_errors": [],
            "iterations": 0,
            "status": "FAIL"
        }
        
        # Run graph execution synchronously (using run_in_executor to avoid blocking event loop if LLM is blocking)
        loop = asyncio.get_running_loop()
        final_state = await loop.run_in_executor(
            None, 
            lambda: agent_graph.invoke(initial_state)
        )
        
        logger.info(f"Graph execution complete. Iterations used: {final_state.get('iterations')}")
        
        return GenerateResponse(
            task=final_state.get("task", request.task),
            generated_code=final_state.get("generated_code", ""),
            documentation=final_state.get("documentation", ""),
            validation_errors=final_state.get("validation_errors", []),
            iterations=final_state.get("iterations", 0),
            status=final_state.get("status", "FAIL")
        )
        
    except Exception as e:
        logger.error(f"Error executing LangGraph pipeline: {str(e)}", exc_info=True)
        raise HTTPException(
            status_code=500,
            detail=f"Internal graph runtime exception: {str(e)}"
        )

@app.get("/api/generate-code/stream")
async def generate_code_stream(
    task: str = Query(..., description="The programming task to execute."),
    constraints: str = Query("", description="Optional prompt constraints.")
):
    """
    Real-time Server-Sent Events (SSE) streaming endpoint.
    Streams state-snapshots dynamically as each node completes execution.
    """
    logger.info(f"SSE Connection initialized. Task='{task}'")
    
    async def event_generator():
        # Track active connection state
        current_state = {
            "task": task,
            "generated_code": "",
            "documentation": "",
            "validation_errors": [],
            "iterations": 0,
            "status": "FAIL"
        }
        
        # Yield init status
        yield {
            "event": "init",
            "data": json.dumps({"node": "system", "state": current_state})
        }
        
        try:
            # We wrap the synchronous graph.stream in a loop and yield steps in an async generator.
            # Using asyncio.sleep to cooperate yielding control to the event loop.
            
            # Run graph execution step-by-step
            for event in agent_graph.stream(current_state):
                for node_name, state_update in event.items():
                    logger.info(f"Agent state update from node '{node_name}'")
                    # Update local tracking copy
                    current_state.update(state_update)
                    
                    # Yield step event
                    yield {
                        "event": "step",
                        "data": json.dumps({
                            "node": node_name,
                            "state": current_state
                        })
                    }
                    # Small breathing space for event loops
                    await asyncio.sleep(0.1)
            
            # Send completion signal
            yield {
                "event": "complete",
                "data": json.dumps({"node": "system", "state": current_state})
            }
            
        except Exception as e:
            logger.error(f"SSE generator crashed: {str(e)}")
            yield {
                "event": "error",
                "data": json.dumps({"error": f"Workflow failed: {str(e)}"})
            }

    return EventSourceResponse(event_generator())

if __name__ == "__main__":
    import uvicorn
    # Start ASGI application
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
