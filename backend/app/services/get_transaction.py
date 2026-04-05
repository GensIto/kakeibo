from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.transaction import Transaction as TransactionModel
from app.schemas.transaction import Transaction


class GetTransaction:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def execute(self, transaction_id: int) -> Transaction | None:
        result = await self.db.execute(
            select(TransactionModel).where(TransactionModel.id == transaction_id)
        )
        row = result.scalar_one_or_none()
        return Transaction.model_validate(row) if row else None
