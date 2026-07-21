import { Test, TestingModule } from '@nestjs/testing';
import { ExpenseController } from './expense.controller';
import { ExpenseService } from './expense.service';

const mockExpense = {
  id: '1',
  amount: 50000,
  description: 'Ăn trưa',
  category: 'Ăn uống',
  expenseDate: new Date('2026-06-14'),
  createdAt: new Date(),
  updatedAt: new Date(),
};

const mockExpenseService = {
  create: jest.fn().mockResolvedValue(mockExpense),
  findAll: jest.fn().mockResolvedValue([mockExpense]),
  findOne: jest.fn().mockResolvedValue(mockExpense),
  update: jest.fn().mockResolvedValue(mockExpense),
  remove: jest.fn().mockResolvedValue(undefined),
  getTotalByCategory: jest.fn().mockResolvedValue([]),
};

describe('ExpenseController', () => {
  let controller: ExpenseController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ExpenseController],
      providers: [
        { provide: ExpenseService, useValue: mockExpenseService },
      ],
    }).compile();

    controller = module.get<ExpenseController>(ExpenseController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should create an expense', async () => {
    const dto = {
      amount: 50000,
      description: 'Ăn trưa',
      category: 'Ăn uống',
      expenseDate: new Date('2026-06-14'),
    };
    expect(await controller.create(dto)).toEqual(mockExpense);
    expect(mockExpenseService.create).toHaveBeenCalledWith(dto);
  });

  it('should return all expenses', async () => {
    expect(await controller.findAll()).toEqual([mockExpense]);
  });

  it('should return one expense', async () => {
    expect(await controller.findOne('1')).toEqual(mockExpense);
  });

  it('should update an expense', async () => {
    const dto = { amount: 60000 };
    expect(await controller.update('1', dto)).toEqual(mockExpense);
    expect(mockExpenseService.update).toHaveBeenCalledWith('1', dto);
  });

  it('should remove an expense', async () => {
    await controller.remove('1');
    expect(mockExpenseService.remove).toHaveBeenCalledWith('1');
  });
});
