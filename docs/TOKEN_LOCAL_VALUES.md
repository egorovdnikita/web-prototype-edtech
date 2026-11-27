# Локальные значения: инвентаризация

Срез после аудита 2026-11-27. Значения сохранены ради неизменности интерфейса; это не предложения заменить их ближайшими числами Box UI. Стандартные border 1/2/4 px, line-height в относительных единицах и transition 150 ms также остаются локальными: соответствующих шкал в Box UI нет. Геометрия grid, viewport/calc, проценты прогресса, SVG и форма медалей — продуктовая геометрия, а не семантические токены Box UI. Иконки исключены.

| Значение / утилита | Файлы |
|---|---|
| `aspect-[320/300]` | `src/components/training/mechanics.tsx` |
| `basis-[calc(100%-52px)]` | `src/components/practice/mistakes-view.tsx` |
| `border-[3px]` | `src/components/progress/progress-ui.tsx` |
| `bottom-[calc(57px+env(safe-area-inset-bottom))]` | `src/components/practice/trainer-session.tsx`, `src/components/training/mechanics.tsx` |
| `grid-cols-[248px_minmax(0,1fr)]` | `src/components/shell/app-shell.tsx` |
| `grid-cols-[300px_minmax(0,1fr)]` | `src/components/chats/chats-view.tsx` |
| `grid-cols-[40px_minmax(0,1fr)_72px]` | `src/components/practice/trainer-grid.tsx` |
| `grid-cols-[72px_1fr_auto]` | `src/app/[subject]/progress/page.tsx` |
| `grid-cols-[minmax(0,1fr)_320px]` | `src/components/meetings/recording-view.tsx`, `src/components/shell/app-shell.tsx` |
| `grid-cols-[minmax(0,1fr)_340px]` | `src/components/mentor/exam-room.tsx` |
| `grid-cols-[minmax(0,1fr)_360px]` | `src/components/mentor/mentor-view.tsx` |
| `grid-cols-[minmax(0,2fr)_minmax(0,3fr)]` | `src/components/training/mechanics.tsx` |
| `grid-cols-[minmax(0,3fr)_minmax(0,2fr)]` | `src/components/training/mechanics.tsx` |
| `h-[600px]` | `src/components/chats/chats-view.tsx` |
| `h-[calc(100dvh-210px)]` | `src/components/chats/chats-view.tsx` |
| `inset-[4px]` | `src/components/progress/progress-ui.tsx` |
| `inset-y-[-3px]` | `src/components/practice/trainer-grid.tsx` |
| `inset-y-[-4px]` | `src/components/plan/side-cards.tsx` |
| `leading-5` | `src/components/shell/app-shell.tsx` |
| `leading-8` | `src/components/training/mechanics.tsx` |
| `leading-[2.2]` | `src/components/training/mechanics.tsx` |
| `leading-[2.4]` | `src/components/training/mechanics.tsx` |
| `leading-none` | `src/app/[subject]/progress/page.tsx`, `src/components/practice/trainer-session.tsx`, `src/components/work/work-result.tsx` |
| `leading-relaxed` | `src/components/account/recheck-view.tsx`, `src/components/account/support-view.tsx`, `src/components/account/survey-view.tsx`, `src/components/calendar/event-sheet.tsx`, `src/components/mentor/exam-room.tsx`, `src/components/mentor/mentor-view.tsx`, `src/components/practice/mistakes-view.tsx`, `src/components/practice/trainer-session.tsx`, `src/components/training/mechanics.tsx`, `src/components/training/training-player.tsx`, `src/components/work/distribution-gate.tsx`, `src/components/work/work-result.tsx`, `src/components/work/work-solve.tsx` |
| `leading-snug` | `src/app/[subject]/practice/page.tsx`, `src/app/[subject]/progress/achievements/page.tsx`, `src/components/account/notifications-view.tsx`, `src/components/calendar/calendar-view.tsx`, `src/components/calendar/event-sheet.tsx`, `src/components/chats/chats-view.tsx`, `src/components/meetings/recording-view.tsx`, `src/components/mentor/mentor-view.tsx`, `src/components/plan/plan-row.tsx`, `src/components/plan/week-planner.tsx`, `src/components/practice/mistakes-link.tsx`, `src/components/practice/mistakes-view.tsx`, `src/components/program/materials-view.tsx`, `src/components/progress/achievement-toast.tsx`, `src/components/training/mechanics.tsx`, `src/components/training/training-list.tsx` |
| `leading-tight` | `src/app/[subject]/more/page.tsx`, `src/app/[subject]/practice/page.tsx`, `src/app/[subject]/practice/trainer/page.tsx`, `src/app/[subject]/practice/trainings/page.tsx`, `src/app/[subject]/program/materials/page.tsx`, `src/app/[subject]/program/page.tsx`, `src/app/[subject]/progress/achievements/page.tsx`, `src/app/[subject]/progress/gradebook/page.tsx`, `src/app/[subject]/progress/page.tsx`, `src/components/account/demo-week.tsx`, `src/components/account/notifications-view.tsx`, `src/components/account/profile-view.tsx`, `src/components/account/recheck-view.tsx`, `src/components/account/support-view.tsx`, `src/components/account/survey-view.tsx`, `src/components/calendar/calendar-view.tsx`, `src/components/chats/chats-view.tsx`, `src/components/lesson/lesson-view.tsx`, `src/components/meetings/recording-view.tsx`, `src/components/mentor/exam-room.tsx`, `src/components/mentor/mentor-view.tsx`, `src/components/mentor/mentor-waiting.tsx`, `src/components/payment/payment-view.tsx`, `src/components/plan/week-planner.tsx`, `src/components/practice/mistakes-view.tsx`, `src/components/practice/trainer-grid.tsx`, `src/components/practice/trainer-session.tsx`, `src/components/shell/app-shell.tsx`, `src/components/training/mechanics.tsx`, `src/components/training/training-player.tsx`, `src/components/work/distribution-gate.tsx`, `src/components/work/work-solve.tsx` |
| `max-h-[60dvh]` | `src/components/mentor/mentor-view.tsx` |
| `max-h-[90dvh]` | `src/components/calendar/event-sheet.tsx` |
| `max-w-[85%]` | `src/components/chats/chats-view.tsx`, `src/components/mentor/mentor-view.tsx` |
| `min-h-[320px]` | `src/components/mentor/mentor-view.tsx` |
| `min-h-[420px]` | `src/components/calendar/calendar-view.tsx`, `src/components/chats/chats-view.tsx` |
| `min-w-[200px]` | `src/components/calendar/calendar-view.tsx`, `src/components/work/work-solve.tsx` |
| `opacity-0` | `src/components/account/profile-view.tsx` |
| `opacity-100` | `src/components/account/profile-view.tsx` |
| `opacity-40` | `src/components/meetings/recording-view.tsx` |
| `opacity-60` | `src/components/practice/trainer-grid.tsx`, `src/components/progress/progress-ui.tsx`, `src/components/training/mechanics.tsx` |
| `opacity-70` | `src/components/chats/chats-view.tsx`, `src/components/lesson/lesson-view.tsx`, `src/components/mentor/mentor-view.tsx` |
| `opacity-80` | `src/components/mentor/exam-room.tsx` |
| `pb-[calc(1.25rem+env(safe-area-inset-bottom))]` | `src/components/calendar/event-sheet.tsx`, `src/components/payment/payment-view.tsx` |
| `tracking-wide` | `src/components/account/demo-week.tsx`, `src/components/account/notifications-view.tsx`, `src/components/calendar/event-sheet.tsx`, `src/components/program/materials-view.tsx`, `src/components/training/training-player.tsx` |
| `underline-offset-[6px]` | `src/components/training/mechanics.tsx` |
| `w-[172px]` | `src/components/shell/app-shell.tsx` |
