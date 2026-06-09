from pydantic import BaseModel, Field
from typing import List, Optional

class GenerateRequest(BaseModel):
    task: str = Field(..., description="The programming task requirement to generate code for.")
    constraints: Optional[str] = Field("", description="Optional system constraints or guidelines (e.g., performance, safety).")

class GenerateResponse(BaseModel):
    task: str = Field(..., description="The original task requested.")
    generated_code: str = Field(..., description="The final generated Python code.")
    documentation: str = Field(..., description="The markdown architectural documentation and complexity analysis.")
    validation_errors: List[str] = Field(..., description="Any validation errors encountered by the QA node.")
    iterations: int = Field(..., description="Total feedback-loop iterations completed.")
    status: str = Field(..., description="The execution resolution status (PASS or FAIL).")
