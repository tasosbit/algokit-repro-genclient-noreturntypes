import { Contract, log } from '@algorandfoundation/algorand-typescript'

export class NotWorking extends Contract {
  hello(name: string) {
    log(`Hello, ${name}`)
  }
}
