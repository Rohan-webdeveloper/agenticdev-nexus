import os
import sys

# Append the directory containing 'app' to python search path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from app.graph import agent_graph

def test_pipeline():
    print("=" * 60)
    print("RUNNING MULTI-AGENT STATE-MACHINE PIPELINE VERIFICATION")
    print("=" * 60)
    
    # Define test task input
    test_state = {
        "task": "Build a module that returns the average of a list. Must handle empty inputs safely.",
        "generated_code": "",
        "documentation": "",
        "validation_errors": [],
        "iterations": 0,
        "status": "FAIL"
    }
    
    print(f"Task payload: {test_state['task']}\n")
    
    # Run the graph and stream node state updates
    print("[STREAM] Initializing execution stream:")
    for step in agent_graph.stream(test_state):
        for node_name, node_update in step.items():
            print(f"\n>>> Node Executed: [{node_name.upper()}]")
            
            # Print specific output snapshots based on active node
            if "generated_code" in node_update:
                snippet = node_update["generated_code"][:150].replace("\n", " ") + "..."
                print(f"   Generated Code Snippet: {snippet}")
            if "documentation" in node_update:
                doc_snippet = node_update["documentation"][:150].replace("\n", " ") + "..."
                print(f"   Generated Documentation Snippet: {doc_snippet}")
            if "status" in node_update:
                print(f"   Validation Status Flag: {node_update['status']}")
                print(f"   Validation Error Logs: {node_update.get('validation_errors', [])}")
            if "iterations" in node_update:
                print(f"   Total Iteration Count: {node_update['iterations']}")
    
    # Retrieve final execution state
    final_output = agent_graph.invoke(test_state)
    print("\n" + "=" * 60)
    print("FINAL RESOLVED PIPELINE STATE SUMMARY")
    print("=" * 60)
    print(f"Status: {final_output.get('status')}")
    print(f"Refactor Iterations: {final_output.get('iterations')}")
    print("-" * 60)
    print("Final Code Output:")
    print(final_output.get('generated_code'))
    print("-" * 60)
    print("Final Documentation Output:")
    print(final_output.get('documentation'))
    print("=" * 60)

if __name__ == "__main__":
    test_pipeline()
