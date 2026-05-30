import { create } from "zustand"
import { persist } from "zustand/middleware"

interface CounterInterface {
  count: number
  increase: () => void
  decrease: () => void
}

interface ProductData {
  id: string
  title: string
  description: string
  price: number
  image: string
}

interface ProductInterface {
  product: ProductData | null
  setProduct: (payload: ProductData) => void
  removeProduct: () => void
}

interface StudentData {
  id: string | number
  fullname: string
  email: string
  mobile: number
  address: string
}

interface StudentInterface {
  students: StudentData[] | []
  setStudents: (payload: StudentData) => void
}

export const useCounter = create<CounterInterface>()(
  persist(
    (set) => ({
      count: 0,
      increase: () => set((state) => ({ count: state.count + 1 })),
      decrease: () => set((state) => ({ count: state.count - 1 })),
    }),
    { name: "counterStorage" },
  ),
)

export const useProduct = create<ProductInterface>((set) => ({
  product: null,
  setProduct: (payload: ProductData) => set(() => ({ product: payload })),
  removeProduct: () => set(() => ({ product: null })),
}))

export const useStudent = create<StudentInterface>()(
  persist(
    (set) => ({
      students: [],
      setStudents: (payload: StudentData) =>
        set((state) => ({ students: [...state.students, payload] })),
    }),
    { name: "studentStorage" },
  ),
)
