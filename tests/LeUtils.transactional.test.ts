import {describe, it, expect} from 'vitest';
import { 
	createTransactionalValue,
	transactionSetAndCommit,
	transactionSetWithoutCommitting,
	transactionCommitChange,
	transactionCancelChange,
	transactionIsChangeRelevant,
	transactionGetCommittedValue,
	transactionGetValue,
} from '../src/index';

describe('TransactionalValue Lifecycle', () => 
{
	it('handles basic set and commit', () => 
	{
		const tv = createTransactionalValue(10);
		expect(transactionGetValue(tv)).toBe(10);
    
		transactionSetAndCommit(tv, 20);
		expect(transactionGetValue(tv)).toBe(20);
		expect(transactionGetCommittedValue(tv)).toBe(20);
	});

	it('handles uncommitted changes', () => 
	{
		const tv = createTransactionalValue(10);
		const changeId = transactionSetWithoutCommitting(tv, 20);
    
		expect(transactionGetValue(tv)).toBe(20); // Uncommitted value
		expect(transactionGetCommittedValue(tv)).toBe(10); // Still 10
		expect(transactionIsChangeRelevant(tv, changeId)).toBe(true);
    
		transactionCommitChange(tv, changeId);
		expect(transactionGetCommittedValue(tv)).toBe(20);
		expect(transactionIsChangeRelevant(tv, changeId)).toBe(false);
	});

	it('handles cancelling changes', () => 
	{
		const tv = createTransactionalValue(10);
		const changeId = transactionSetWithoutCommitting(tv, 20);
    
		transactionCancelChange(tv, changeId);
		expect(transactionGetValue(tv)).toBe(10);
		expect(transactionGetCommittedValue(tv)).toBe(10);
	});

	it('handles multiple stacked changes', () => 
	{
		const tv = createTransactionalValue(10);
		const id1 = transactionSetWithoutCommitting(tv, 20);
		const id2 = transactionSetWithoutCommitting(tv, 30);
    
		expect(transactionGetValue(tv)).toBe(30);
    
		transactionCancelChange(tv, id2);
		expect(transactionGetValue(tv)).toBe(20); // Falls back to previous uncommitted
    
		transactionCommitChange(tv, id1);
		expect(transactionGetCommittedValue(tv)).toBe(20);
	});
});
