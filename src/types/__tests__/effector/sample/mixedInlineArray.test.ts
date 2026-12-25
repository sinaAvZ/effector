import {createEffect, createEvent, sample} from 'effector'

const typecheck = '{global}'

test('mixed clock array accepts both unit types (should pass)', () => {
  const event = createEvent()
  const effect = createEffect(async () => 1)
  const target = createEvent()

  sample({clock: [effect.done, event], target})
  sample({clock: [event, effect.done], target})

  expect(typecheck).toMatchInlineSnapshot(`
    "
    no errors
    "
  `)
})

test('mixed target array checks each unit against fn output', () => {
  const number = createEvent<number>()
  const wide = createEvent<string | number>()
  const text = createEvent<string>()

  sample({clock: number, fn: value => String(value), target: [text, wide]})
  sample({clock: number, fn: value => String(value), target: [wide, text]})
  function invalid() {
    // @ts-expect-error
    sample({clock: number, fn: value => String(value), target: [wide, number]})
    // @ts-expect-error
    sample({clock: number, fn: value => String(value), target: [number, wide]})
  }
  expect(typecheck).toMatchInlineSnapshot(`
    "
    Type 'string' is not assignable to type 'number'.
    Type 'EventCallable<number>' is not assignable to type 'Unit<string>'.
      Types of property '__' are incompatible.
        Type 'number' is not assignable to type 'string'.
    Type 'string' is not assignable to type 'number'.
    Type 'EventCallable<number>' is not assignable to type 'Unit<string>'.
      Types of property '__' are incompatible.
        Type 'number' is not assignable to type 'string'.
    "
  `)
})
