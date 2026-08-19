import { TodoList } from "@/components/todo-list"
import { AuroraText } from "@/components/ui/aurora-text"

export default function Page() {
  const title = "오늘의 할 일"

  return (
    <div className="flex min-h-svh justify-center p-6">
      <div className="flex w-full max-w-md min-w-0 flex-col gap-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            ✨ <AuroraText>{title}</AuroraText>
          </h1>
        </div>
        <TodoList />
      </div>
    </div>
  )
}
