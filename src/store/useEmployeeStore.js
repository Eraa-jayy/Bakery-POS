import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const initialEmployees = [
  {
    id: "emp_1",
    name: "Admin User",
    email: "admin@bakery.com",
    role: "ADMIN",
    status: "ACTIVE",
    createdAt: new Date(Date.now() - 30 * 24 * 3600 * 1000).toISOString(), // 30 days ago
  },
  {
    id: "emp_2",
    name: "John Cashier",
    email: "cashier@bakery.com",
    role: "CASHIER",
    status: "ACTIVE",
    createdAt: new Date(Date.now() - 15 * 24 * 3600 * 1000).toISOString(), // 15 days ago
  },
  {
    id: "emp_3",
    name: "Sarah Baker",
    email: "sarah@bakery.com",
    role: "CASHIER",
    status: "ACTIVE",
    createdAt: new Date(Date.now() - 5 * 24 * 3600 * 1000).toISOString(), // 5 days ago
  }
];

export const useEmployeeStore = create(
  persist(
    (set, get) => ({
      employees: initialEmployees,
      
      addEmployee: (employee) => {
        const newEmployee = {
          ...employee,
          id: `emp_${Date.now()}`,
          status: "ACTIVE",
          createdAt: new Date().toISOString(),
        };
        set({ employees: [...get().employees, newEmployee] });
      },
      
      updateEmployee: (id, updatedFields) => {
        set({
          employees: get().employees.map((emp) =>
            emp.id === id ? { ...emp, ...updatedFields } : emp
          ),
        });
      },
      
      toggleEmployeeStatus: (id) => {
        set({
          employees: get().employees.map((emp) =>
            emp.id === id ? { ...emp, status: emp.status === "ACTIVE" ? "INACTIVE" : "ACTIVE" } : emp
          ),
        });
      },
      
      deleteEmployee: (id) => {
        set({
          employees: get().employees.filter((emp) => emp.id !== id),
        });
      }
    }),
    {
      name: 'bakery-employees-storage',
    }
  )
);
