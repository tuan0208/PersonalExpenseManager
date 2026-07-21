import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { ExpenseService } from './expense.service';
import { Expense } from './expense.entity';

const mockExpense: Expense = {
  id: '1',
  amount: 50000,
  description: 'Ăn trưa',
  category: 'Ăn uống',
  expenseDate: new Date('2026-06-14'),
  createdAt: new Date(),
  updatedAt: new Date(),
};

type MockRepository = Partial<Record<keyof Repository<Expense>, jest.Mock>>;

const createMockRepository = (): MockRepository => ({
  create: jest.fn(),
  save: jest.fn(),
  find: jest.fn(),
  findOne: jest.fn(),
  remove: jest.fn(),
});

describe('ExpenseService', () => {
  let service: ExpenseService;
  let repository: MockRepository;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ExpenseService,
        {
          provide: getRepositoryToken(Expense),
          useValue: createMockRepository(),
        },
      ],
    }).compile();

    service = module.get<ExpenseService>(ExpenseService);
    repository = module.get(getRepositoryToken(Expense));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create and save an expense', async () => {
      repository.create!.mockReturnValue(mockExpense);
      repository.save!.mockResolvedValue(mockExpense);

      const result = await service.create({
        amount: 50000,
        description: 'Ăn trưa',
        category: 'Ăn uống',
        expenseDate: new Date('2026-06-14'),
      });

      expect(repository.create).toHaveBeenCalled();
      expect(repository.save).toHaveBeenCalledWith(mockExpense);
      expect(result).toEqual(mockExpense);
    });
  });

  describe('findAll', () => {
    it('should return an array of expenses', async () => {
      repository.find!.mockResolvedValue([mockExpense]);
      const result = await service.findAll();
      expect(result).toEqual([mockExpense]);
    });
  });

  describe('findOne', () => {
    it('should return a single expense', async () => {
      repository.findOne!.mockResolvedValue(mockExpense);
      const result = await service.findOne('1');
      expect(result).toEqual(mockExpense);
    });

    it('should throw NotFoundException when expense does not exist', async () => {
      repository.findOne!.mockResolvedValue(null);
      await expect(service.findOne('999')).rejects.toThrow(
        NotFoundException,
      );
    });
  });

  describe('remove', () => {
    it('should remove an existing expense', async () => {
      repository.findOne!.mockResolvedValue(mockExpense);
      repository.remove!.mockResolvedValue(mockExpense);
      await service.remove('1');
      expect(repository.remove).toHaveBeenCalledWith(mockExpense);
    });
  });
});
