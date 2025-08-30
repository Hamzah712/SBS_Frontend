import { useAppSelector, useAppDispatch } from '../store/hooks'
import { increment, decrement, incrementByAmount } from '../store/features/counterSlice'

function Counter() {
  const count = useAppSelector((state) => state.counter.value)
  const dispatch = useAppDispatch()

  return (
    <div>
      <div>
        <button onClick={() => dispatch(increment())}>+</button>
        <span>Count: {count}</span>
        <button onClick={() => dispatch(decrement())}>-</button>
      </div>
      <div>
        <button onClick={() => dispatch(incrementByAmount(5))}>
          Add 5
        </button>
      </div>
    </div>
  )
}

export default Counter