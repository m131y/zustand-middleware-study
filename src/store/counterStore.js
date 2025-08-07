// import { subscribeWithSelector } from "zustand/middleware";
// import { create } from "zustand";

// const useCounterStore = create(
//   subscribeWithSelector((set) => ({
//     count: 0,
//     increase: () => set((state) => ({ count: state.count + 1 })),
//     decrease: () => set((state) => ({ count: state.count - 1 })),
//   }))
// );

// useCounterStore.subscribe(
//   // listener 개념
//   (state) => state.count,
//   (count) => {
//     console.log("카운트가 변경되었습니다:", count);
//   }
// );

// export default useCounterStore;

import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";

const useCounterStore = create(
  subscribeWithSelector((set) => ({
    count: 0,
    increase: () => set((state) => ({ count: state.count + 1 })),
    decrease: () => set((state) => ({ count: state.count - 1 })),
  }))
);

export default useCounterStore;
