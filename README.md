# repro-genclient-noreturntypes

Repro of typing issue in generated clients when all contract methods have a void return type

Run `pnpm i` / `npm run build` in /projects/repro-genclient-noreturntypes

HelloWorld client (unchanged, with return type) compiles:

```bash
cd projects/repro-genclient-noreturntypes
tsc --lib esnext,dom --noEmit smart_contracts/artifacts/hello_world/HelloWorldClient.ts && echo OK
OK
```

NotWorking modifies HelloWorld not to return anything. The client has a TS error:

```bash
cd projects/repro-genclient-noreturntypes
tsc --lib esnext,dom --noEmit smart_contracts/artifacts/notworking/NotWorkingClient.ts && echo OK
smart_contracts/artifacts/notworking/NotWorkingClient.ts:344:60 - error TS2344: Type 'MethodReturn<TSignature>' does not satisfy the constraint 'ABIValue | ABIStruct'.
  Type 'void' is not assignable to type 'ABIValue | ABIStruct'.
    Type 'MethodReturn<TSignature>' is not assignable to type 'ABIStruct'.
      Type 'void' is not assignable to type 'ABIStruct'.

344     return returnValue !== undefined ? getArc56ReturnValue<MethodReturn<TSignature>>(returnValue, this.appClient.getABIMethod(method), APP_SPEC.structs) : undefined
```
