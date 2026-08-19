import { CheckSquareIcon } from "@phosphor-icons/react/ssr"
import { TodoList } from "@/components/todo-list"

export default function Page() {
  const title = "오늘 할 일, 하나씩 해봐요"

  return (
    <div className="flex min-h-svh justify-center bg-background p-6">
      <div className="flex w-full max-w-md min-w-0 flex-col gap-6">
        <div className="flex items-center gap-2">
          <CheckSquareIcon
            weight="fill"
            className="size-8 text-primary"
            aria-hidden="true"
          />
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">
            {title}
          </h1>
        </div>
        <TodoList />
      </div>
    </div>
  )
}
