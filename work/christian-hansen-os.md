[← Christian Hansen](../README.md) · [Public repository](https://github.com/Christianwab2027/christian-hansen-os)

![Insight OS](../assets/christian-hansen-os.svg)

# A desktop as a personal homepage

The desktop links my student projects through app icons. Each icon can open a window. React keeps track of the windows while Framer Motion animates them. The design draws inspiration from Brian Jung’s OS-style homepage.

## Read the implementation

1. [Window state](https://github.com/Christianwab2027/christian-hansen-os/blob/3988abe96f2a0daa6cf8a7b7333ed7d04e11879c/app/page.tsx#L25-L54) stores position, size, stacking order and two display flags.
2. [The drag handler](https://github.com/Christianwab2027/christian-hansen-os/blob/3988abe96f2a0daa6cf8a7b7333ed7d04e11879c/app/page.tsx#L584-L614) captures the pointer and limits movement so part of the window stays reachable.
3. [The renderer](https://github.com/Christianwab2027/christian-hansen-os/blob/3988abe96f2a0daa6cf8a7b7333ed7d04e11879c/app/page.tsx#L958-L975) filters minimized windows. Its highlight can disagree with Escape.

[See the regression and the proposed change →](../examples/windows/README.md)
