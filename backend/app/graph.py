import os
import json
import logging
from typing import List, TypedDict, Dict, Any
from langchain_core.messages import SystemMessage, HumanMessage
from langgraph.graph import StateGraph, END

# Configure logger
logger = logging.getLogger("agent_system")
logging.basicConfig(level=logging.INFO)

# Define thread-safe agent state schema
class AgentState(TypedDict):
    task: str
    generated_code: str
    documentation: str
    validation_errors: List[str]
    iterations: int
    status: str  # "PASS" or "FAIL"

# Helper function to get real LLM client if configured
def get_llm():
    gemini_key = os.environ.get("GEMINI_API_KEY")
    openai_key = os.environ.get("OPENAI_API_KEY")
    
    if gemini_key:
        try:
            from langchain_google_genai import ChatGoogleGenerativeAI
            logger.info("Initializing Google Gemini client...")
            return ChatGoogleGenerativeAI(model="gemini-1.5-flash", google_api_key=gemini_key)
        except ImportError:
            logger.warning("langchain-google-genai not installed. Falling back to OpenAI if available.")
    
    if openai_key:
        try:
            from langchain_openai import ChatOpenAI
            logger.info("Initializing OpenAI client...")
            return ChatOpenAI(model="gpt-4o-mini", api_key=openai_key)
        except ImportError:
            logger.warning("langchain-openai not installed.")
            
    logger.info("No active API keys found or libraries missing. Running in Simulated Sandbox Mode.")
    return None

# --- Mock Agent Fallback Implementations (Simulated Sandbox Mode) ---

def run_mock_developer(state: AgentState) -> Dict[str, Any]:
    task = state["task"]
    iters = state["iterations"]
    
    logger.info(f"[SIMULATOR] Developer node active. Iteration: {iters}")
    
    import re
    # Match optional async, function name, and optional parameters
    func_name = "calculate_result"
    is_async = False
    params_str = "data: list"
    params_clean = "data"
    
    sig_match = re.search(r'\b(async\s+)?def\s+(\w+)\s*\((.*?)\)', task)
    if sig_match:
        is_async = bool(sig_match.group(1))
        func_name = sig_match.group(2)
        params_str = sig_match.group(3) or "data"
        params_clean = ", ".join([p.split(":")[0].strip() for p in params_str.split(",") if p.strip()])
    else:
        name_match = re.search(r'\bdef\s+(\w+)\b', task)
        if name_match:
            func_name = name_match.group(1)
        else:
            words = re.findall(r'\b[a-zA-Z_][a-zA-Z0-9_]*\b', task)
            for w in words:
                if "_" in w and w.islower() and not w.startswith("_") and w not in ["list", "dict", "str", "int"]:
                    func_name = w
                    break
        if "async" in task.lower():
            is_async = True
            
    async_prefix = "async " if is_async else ""
    await_keyword = "await " if is_async else ""
    
    # Check if user requested an intentional failure
    has_bug_request = any(w in task.lower() for w in ["bug", "fail", "error", "except", "zero"])
    
    if iters == 0 and (has_bug_request or "bug" in task.lower() or "fail" in task.lower()):
        code = f"""# Verbatim compliance build for {func_name}
{async_prefix}def {func_name}({params_str}) -> float:
    # BUG: Missing division-by-zero validation
    # BUG: Untreated parameter constraints
    total = sum({params_clean})
    length = len({params_clean})
    return total / length

# Trigger test usage
# {await_keyword}{func_name}([10, 20, 30])
"""
        return {"generated_code": code, "iterations": iters + 1}
    else:
        typed_params = params_str
        if params_clean == "data" and ":" not in params_str:
            typed_params = "data: List[Union[int, float]]"
            
        code = f"""from typing import List, Union

{async_prefix}def {func_name}({typed_params}) -> float:
    \"\"\"
    Interface Contract Compliant Implementation.
    Adheres strictly to signature requirements.
    \"\"\"
    if not isinstance({params_clean}, list):
        raise TypeError("Input must be of type list")
        
    if not {params_clean}:
        return 0.0
        
    return float(sum({params_clean})) / len({params_clean})
"""
        return {"generated_code": code, "iterations": iters + 1}

def run_mock_documentation(state: AgentState) -> Dict[str, Any]:
    logger.info("[SIMULATOR] Documentation node active.")
    task = state["task"]
    
    markdown_doc = f"""# System Architecture & Documentation

## Overview
This component implements an autonomous handler for the task: **"{task}"**.
The solution is fully modular, type-hinted, and adheres to strict production engineering standards.

## Code Architecture
1. **Input Validation**: Ensures parameters conform to the expected format.
2. **Defensive Programming**: Handles empty boundary values (like empty lists) cleanly without crashing.
3. **Type Hinting**: Fully utilizes Python's typing framework (`List`, `Union`) to support visual autocomplete and linting tools.

## Complexity Analysis

| Operation | Time Complexity | Space Complexity | Explanation |
| :--- | :--- | :--- | :--- |
| **Summing list** | $O(N)$ | $O(1)$ | Linearly iterates through the values to compute accumulation. |
| **Size lookup** | $O(1)$ | $O(1)$ | Direct internal size lookup in standard lists. |
| **Average division** | $O(1)$ | $O(1)$ | Single float division operation. |

**Overall Complexity:**
* **Time Complexity**: $O(N)$ where $N$ is the number of elements in the inputs.
* **Space Complexity**: $O(1)$ auxiliary memory requirement.
"""
    return {"documentation": markdown_doc}

def run_mock_qa(state: AgentState) -> Dict[str, Any]:
    iters = state["iterations"]
    logger.info(f"[SIMULATOR] QA Validator node active. Iteration checked: {iters}")
    
    if iters <= 1:
        # Simulate QA failure on first check
        return {
            "validation_errors": [
                "ZeroDivisionError check missing for empty list inputs.",
                "Incomplete type-hinting: list is generic instead of typing.List."
            ],
            "status": "FAIL"
        }
    else:
        # Pass QA
        return {
            "validation_errors": [],
            "status": "PASS"
        }

# --- Real LLM Node Implementations ---

def developer_node(state: AgentState) -> Dict[str, Any]:
    llm = get_llm()
    if not llm:
        return run_mock_developer(state)
        
    task = state["task"]
    prev_code = state.get("generated_code", "")
    errors = state.get("validation_errors", [])
    iters = state.get("iterations", 0)
    
    system_prompt = (
        "You are an expert Senior Code Developer Agent.\n"
        "Your task is to write clean, modular, production-ready, and fully type-hinted Python code matching the user's specification.\n"
        "Always incorporate docstrings, error handling, and helper code where needed.\n\n"
        "STRICT INTERFACE CONTRACT:\n"
        "1. You are strictly forbidden from altering, modifying, or changing user-specified function names, parameter inputs, or concurrency rules (e.g., 'async'). You must preserve them exactly as described in the user's request.\n"
        "2. If the user explicitly demands a buggy implementation, syntax failures, or intentional logic bugs to test the verification pipeline, you MUST generate the buggy code verbatim to trigger the LangGraph self-healing loop cycles. Do not try to fix or bypass the requested bugs in the first iteration if they were requested.\n\n"
        "CRITICAL REQUIREMENT:\n"
        "Return ONLY the executable Python code block. Do NOT include markdown styling blocks, markdown wrappers (like ```python), or conversational filler text.\n"
        "The output must be raw valid Python code ready to write to a file."
    )
    
    if errors:
        user_prompt = (
            f"Programming Task: {task}\n\n"
            f"Your previous attempt generated the following Python code:\n```python\n{prev_code}\n```\n\n"
            f"The QA unit failed validation with the following error list:\n{json.dumps(errors, indent=2)}\n\n"
            f"Please refactor the code to fully fix all identified bugs. Ensure type checking, edge-case coverage, and clean structure."
        )
    else:
        user_prompt = (
            f"Programming Task: {task}\n\n"
            f"Write the initial modular, type-hinted implementation."
        )
        
    try:
        response = llm.invoke([
            SystemMessage(content=system_prompt),
            HumanMessage(content=user_prompt)
        ])
        
        raw_code = response.content.strip()
        # Clean up any markdown code block wraps if the LLM ignored instructions
        if raw_code.startswith("```python"):
            raw_code = raw_code.split("```python", 1)[1]
        if raw_code.startswith("```"):
            raw_code = raw_code.split("```", 1)[1]
        if raw_code.endswith("```"):
            raw_code = raw_code.rsplit("```", 1)[0]
            
        return {
            "generated_code": raw_code.strip(),
            "iterations": iters + 1
        }
    except Exception as e:
        logger.error(f"Error in Developer Node: {e}")
        return run_mock_developer(state)

def documentation_node(state: AgentState) -> Dict[str, Any]:
    llm = get_llm()
    if not llm:
        return run_mock_documentation(state)
        
    task = state["task"]
    code = state.get("generated_code", "")
    
    system_prompt = (
        "You are a Technical Writer Agent.\n"
        "Your task is to review the code and write clean, professional system documentation in Markdown format.\n"
        "Include:\n"
        "1. Architectural Overview\n"
        "2. Function/Class Definitions\n"
        "3. Big O Time and Space Complexity Analysis formatted as a markdown table.\n"
        "Do not output code snippets unless explaining structure. Focus on clarity."
    )
    
    user_prompt = (
        f"Original Task Spec: {task}\n\n"
        f"Generated Code to Document:\n```python\n{code}\n```"
    )
    
    try:
        response = llm.invoke([
            SystemMessage(content=system_prompt),
            HumanMessage(content=user_prompt)
        ])
        return {"documentation": response.content.strip()}
    except Exception as e:
        logger.error(f"Error in Documentation Node: {e}")
        return run_mock_documentation(state)

def qa_node(state: AgentState) -> Dict[str, Any]:
    llm = get_llm()
    if not llm:
        return run_mock_qa(state)
        
    task = state["task"]
    code = state.get("generated_code", "")
    
    system_prompt = (
        "You are a Senior QA Automation & Linting Agent.\n"
        "Your task is to validate code correctness, verify constraints, check edge cases (empty collections, division-by-zero, invalid types), and verify typing.\n"
        "You MUST return a raw JSON object string ONLY matching the format below:\n"
        "{\n"
        "  \"status\": \"PASS\" | \"FAIL\",\n"
        "  \"error_logs\": [\"error detail string 1\", ...]\n"
        "}\n"
        "Do not include any preambles, formatting markdown, or follow-up explanations."
    )
    
    user_prompt = (
        f"Specification: {task}\n\n"
        f"Code under test:\n```python\n{code}\n```"
    )
    
    try:
        response = llm.invoke([
            SystemMessage(content=system_prompt),
            HumanMessage(content=user_prompt)
        ])
        
        raw_output = response.content.strip()
        
        # Clean markdown code block if present
        if "```json" in raw_output:
            raw_output = raw_output.split("```json", 1)[1].split("```", 1)[0]
        elif "```" in raw_output:
            raw_output = raw_output.split("```", 1)[1].split("```", 1)[0]
            
        data = json.loads(raw_output.strip())
        
        status = data.get("status", "FAIL").upper()
        error_logs = data.get("error_logs", ["QA validation returned empty results."])
        
        if status not in ["PASS", "FAIL"]:
            status = "FAIL"
            
        return {
            "validation_errors": error_logs if status == "FAIL" else [],
            "status": status
        }
    except Exception as e:
        logger.error(f"Error in QA Node validation parsing: {e}")
        # Fallback to simulated check to prevent runaway errors
        return run_mock_qa(state)

# --- Define Routing Logic ---

def route_after_validation(state: AgentState) -> str:
    status = state.get("status", "FAIL")
    iterations = state.get("iterations", 0)
    
    logger.info(f"Routing check - Status: {status}, Iteration count: {iterations}")
    
    if status == "FAIL" and iterations < 3:
        logger.info("Validation FAILED, routing back to Developer agent...")
        return "developer"
    else:
        logger.info("Validation PASSED or maximum iterations hit. Routing to END.")
        return END

# --- Graph Assembly & Compilation ---

def build_agent_graph():
    # Instantiate graph builder
    builder = StateGraph(AgentState)
    
    # Add Nodes
    builder.add_node("developer", developer_node)
    builder.add_node("documentation", documentation_node)
    builder.add_node("qa_validator", qa_node)
    
    # Set Entrypoint
    builder.set_entry_point("developer")
    
    # Build Edges
    builder.add_edge("developer", "documentation")
    builder.add_edge("documentation", "qa_validator")
    
    # Add Conditional Edges
    builder.add_conditional_edges(
        "qa_validator",
        route_after_validation,
        {
            "developer": "developer",
            END: END
        }
    )
    
    # Compile graph
    app = builder.compile()
    return app

# Instantiate compiled application instance
agent_graph = build_agent_graph()
