import { describe, test, expect, it } from 'vitest'
import { myCustomAdd, fabonacci } from '../src/utils/math'
// 測試程式碼是獨立的一份，不會複製正式程式碼，而是直接引用它。
// 測試程式碼的工作就是：把正式程式碼叫進來，餵給它數字，檢查它吐出來的答案對不對。

// 這是 Vitest 測試框架的語法，不是原生 JavaScript。

// TypeScript（JS 的強型別版本）← 這是語言
// │
// ├── 正式程式碼  src/utils/math.ts     ← 用 TS 寫的
// │
// └── 測試程式碼  test/utils.test.ts    ← 也是用 TS 寫的
//       │
//       └── 裡面用了 Vitest 這個套件提供的 describe / it / expect

describe('math utils testing', () => {
  describe('myCustomAdd testing', () => {
    it('should return 3 when add 1 and 2', () => {
      // arrange
      const a = 1
      const b = 2

      // act
      const actual = myCustomAdd(a, b)

      // assert
      expect(actual).toBe(3)
    })
    it('should return 5 when add 2 and 3', () => {
      expect(myCustomAdd(2, 3)).toBe(5)
    })
  })

  describe('fabonacci testing', () => {
    it('should return 1 when n is 1', () => {
      // arrange
      const n = 1

      // act
      const actual = fabonacci(n)

      // assert
      expect(actual).toBe(1)
    })
    it('should return 1 when n is 2', () => {
      // arrange
      const n = 2

      // act
      const actual = fabonacci(n)

      // assert
      expect(actual).toBe(1)
    })
    it('should return 2 when n is 3', () => {
      // arrange
      const n = 3

      // act
      const actual = fabonacci(n)

      // assert
      expect(actual).toBe(2)
    })
  })
})