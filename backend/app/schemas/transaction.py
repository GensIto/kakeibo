from datetime import datetime

from pydantic import BaseModel, ConfigDict


class Transaction(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    date: datetime
    type: str
    category: str
    amount: int
    memo: str


class TransactionCreate(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    date: datetime
    type: str
    category: str
    amount: int
    memo: str
