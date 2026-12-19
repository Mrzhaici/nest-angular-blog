// import { Component } from '@angular/core';

// @Component({
//   selector: 'blog-music-widget',
//   standalone: true,
//   template: `
//     <div
//       class="rounded-[20px] border border-[#e9ecf2] bg-white p-[22px]
//              shadow-[0_1px_2px_rgba(15,23,42,.04),0_10px_26px_-18px_rgba(15,23,42,.22)]
//              dark:border-[#222b39] dark:bg-[#141a23]"
//     >
//       <!-- 标题 -->
//       <div class="mb-4 flex items-center gap-2 text-sm font-bold text-[#0f172a]
//                   dark:text-[#e9eef7]">
//         <span class="h-[13px] w-[3px] rounded-sm bg-linear-to-b from-[#2f6bff] to-[#7b5cff]"></span>
//         最近在听
//         <svg class="ml-auto h-4 w-4 text-text-three" viewBox="0 0 24 24"
//              fill="none" stroke="currentColor" stroke-width="2"
//              stroke-linecap="round" stroke-linejoin="round">
//           <path d="M9 18V5l12-2v13" />
//           <circle cx="6" cy="18" r="3" />
//           <circle cx="18" cy="16" r="3" />
//         </svg>
//       </div>

//       <!-- 当前播放 -->
//       <div
//   class="group flex items-center gap-3 rounded-2xl border border-[#e9ecf2]
//          bg-[#fafbfd] p-3 transition hover:-translate-y-px
//          hover:border-[#cdd9ff] hover:shadow-[0_12px_24px_-16px_rgba(47,107,255,.6)]
//          dark:border-[#222b39] dark:bg-[#111720] dark:hover:border-[#3f5699]"
// >
//   <!-- 封面 -->
//   <div
//     class="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-xl
//            bg-linear-to-br from-[#ffd9cc] via-[#e7dcff] to-[#cfe0ff] text-[#7a5cc4]"
//   >
//     <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none"
//          stroke="currentColor" stroke-width="2"
//          stroke-linecap="round" stroke-linejoin="round">
//       <path d="M9 18V5l12-2v13" />
//       <circle cx="6" cy="18" r="3" />
//       <circle cx="18" cy="16" r="3" />
//     </svg>
//   </div>

//   <!-- 歌名 / 歌手 -->
//   <div class="min-w-0 flex-1">
//     <div class="truncate text-[13.5px] font-semibold text-[#0f172a]
//                 group-hover:text-[#2f6bff] dark:text-[#e9eef7]">
//       晴天
//     </div>
//     <div class="mt-0.5 truncate text-xs text-[#98a1b3] dark:text-[#6c7891]">
//       周杰伦 · 叶惠美
//     </div>
//   </div>

//   <!-- 播放控制（纯样式） -->
//   <div class="flex shrink-0 items-center gap-1.5">
//     <!-- 上一首 -->
//     <button type="button" aria-label="上一首"
//             class="grid h-8 w-8 place-items-center rounded-full text-[#98a1b3]
//                    transition hover:bg-white hover:text-[#2f6bff] active:scale-95
//                    dark:text-[#9aa7bd] dark:hover:bg-[#1b2433]
//                    dark:hover:text-[#8fb0ff]">
//       <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none"
//            stroke="currentColor" stroke-width="2"
//            stroke-linecap="round" stroke-linejoin="round">
//         <path d="M19 20 9 12l10-8v16Z" fill="currentColor" stroke="none" />
//         <path d="M5 5v14" />
//       </svg>
//     </button>

//     <!-- 播放 -->
//     <button type="button" aria-label="播放"
//             class="grid h-9 w-9 place-items-center rounded-full
//                    bg-linear-to-br from-[#2f6bff] to-[#5a63f0] text-white
//                    shadow-[0_8px_16px_-8px_rgba(47,107,255,.9)]
//                    transition hover:-translate-y-px active:scale-95">
//       <svg class="h-4 w-4 translate-x-px" viewBox="0 0 24 24" fill="currentColor">
//         <path d="M8 5.5v13a1 1 0 0 0 1.52.86l10.2-6.5a1 1 0 0 0 0-1.72L9.52 4.64A1 1 0 0 0 8 5.5Z" />
//       </svg>
//     </button>

//     <!-- 下一首 -->
//     <button type="button" aria-label="下一首"
//             class="grid h-8 w-8 place-items-center rounded-full text-[#98a1b3]
//                    transition hover:bg-white hover:text-[#2f6bff] active:scale-95
//                    dark:text-[#9aa7bd] dark:hover:bg-[#1b2433]
//                    dark:hover:text-[#8fb0ff]">
//       <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none"
//            stroke="currentColor" stroke-width="2"
//            stroke-linecap="round" stroke-linejoin="round">
//         <path d="m5 4 10 8-10 8V4Z" fill="currentColor" stroke="none" />
//         <path d="M19 5v14" />
//       </svg>
//     </button>
//   </div>
// </div>

//     </div>
//   `,
// })
// export class MusicWidgetComponent {
// }