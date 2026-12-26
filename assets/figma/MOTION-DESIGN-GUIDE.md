# Motion design & Figma prototyping guide

## What Figma supports natively
Figma prototypes use triggers and actions. Triggers include click/tap, hover, press, drag, mouse enter/leave, touch press/release, key/gamepad, after delay and video events. Actions include navigation, back, overlays, variable changes and conditionals.

### Frame transition families
- **Instant** — immediate state change.
- **Dissolve** — fade between frames.
- **Smart Animate** — matches same-named layers in corresponding hierarchy positions and interpolates supported property changes.
- **Move In / Move Out** — destination or current frame moves over/away from the other.
- **Push** — incoming frame pushes the outgoing frame; good for screen-to-screen swipes.
- **Slide In / Slide Out** — movement combined with dissolve.

Most transitions support duration and easing; directional transitions also support direction. Smart Animate is useful for loading sequences, parallax, touch gestures, sliders, toggles, expanding content and pull-to-refresh.

## Interaction patterns to design and prototype
1. **Navigation transitions:** dissolve, push, slide and move for screen changes.
2. **Shared-element morphs:** matching layer names between frames to animate position, scale, rotation, opacity and shape changes.
3. **Interactive components:** button hover/pressed/disabled, toggles, tabs, segmented controls, checkboxes, accordions and tooltips using component variants.
4. **Overlays:** menus, dialogs, confirmation, popovers, tooltips, keyboards and mobile bottom sheets.
5. **Scroll behaviours:** fixed/sticky headers, overflow scrolling, carousels, galleries, sticky CTAs and layered parallax.
6. **Gesture interactions:** swipe, drag, long press, pull-to-refresh and sliders.
7. **Feedback:** progress bars, spinners, skeleton placeholders, success/error states, toast messages and validation feedback.
8. **Media motion:** animated GIF and video fills for rich content. For bespoke vector motion, plan a Lottie/Rive handoff where supported by the production stack; don't assume Figma's native prototype transitions replace a dedicated runtime.
9. **Micro-interactions:** button press, icon state, like/save, copy confirmation, menu reveal, input focus and subtle card emphasis.

## Responsive motion principles
### Desktop
- Hover and focus states may add feedback, but never make hover the only way to discover or operate a control.
- Use restrained pointer parallax and card tilt only when it improves hierarchy.
- Use keyboard focus-visible states and ensure all interactions work without a mouse.

### Mobile
- Design tap, press, swipe and drag as primary interaction patterns; do not depend on hover.
- Use touch targets of at least 44×44px; 48px or more is more comfortable.
- Prefer bottom sheets for contextual actions, bottom navigation for a few primary destinations, and full-width CTAs where appropriate.
- Keep gesture affordances discoverable and provide visible alternatives to drag-only actions.
- Account for safe areas, on-screen keyboard and scroll containers.

## Motion tokens — starting values, not universal rules
| Token | Starting value | Use |
|---|---:|---|
| Micro | 120–180ms | press, toggle, focus |
| UI | 180–280ms | menu, accordion, tooltip |
| Transition | 280–420ms | screen transition |
| Emphasis | 420–650ms | shared-element morph, onboarding |
| Ease standard | cubic-bezier(.2,.8,.2,1) | general UI |
| Ease in/out | ease-in-out | dissolve and simple state change |
| Spring | prototype spring preset | natural overshoot where appropriate |

Keep motion short and purposeful. Avoid stacking multiple attention-grabbing effects at once.

## Accessibility and performance
- Respect prefers-reduced-motion; provide immediate state changes or minimal fades as alternatives.
- Never communicate state through animation or color alone.
- Avoid flashing and large unexpected movement.
- Keep scroll and pointer listeners lightweight; use transforms and opacity where possible.
- Ensure controls remain operable by keyboard and touch.

## Figma workflow
1. Create named starting and destination frames; preserve names/hierarchy for matching layers.
2. Connect hotspots in the Prototype tab and select trigger, action and transition.
3. Tune duration, easing, spring and direction.
4. Use component variants for reusable local interactions.
5. Use overlays for temporary content and overflow settings for scrollable regions.
6. Preview desktop and mobile; document behaviour and edge cases.
7. Handoff trigger, destination, duration, easing, direction, gesture, breakpoint and reduced-motion alternative.

## Official references
- [Prototype animations](https://help.figma.com/hc/en-us/articles/360040522373-Prototype-animations)
- [Smart Animate layers between frames](https://help.figma.com/hc/en-us/articles/360039818874-Smart-animate-layers-between-frames)
- [Connect your prototype](https://help.figma.com/hc/en-us/articles/360040315773-Connect-your-prototype)
- [Prototype easing and spring animations](https://help.figma.com/hc/en-us/articles/360051748654-Prototype-easing-and-spring-animations)
- [Create overlays](https://help.figma.com/hc/en-us/articles/360039818254-Create-overlays-in-your-prototypes)
- [Guide to prototyping in Figma](https://help.figma.com/hc/en-us/articles/360040314193-Guide-to-prototyping-in-Figma)

This guide describes Figma capabilities and design patterns; browser demos are implementation examples, not a promise that every CSS or runtime animation can be recreated identically in a Figma prototype.
