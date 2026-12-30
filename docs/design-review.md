# Frontend design review

Run this opt-in workflow when the objective asks for a design review. A review alone changes no code and needs no global installs. Use the project owner’s publishing instructions.

## Establish the brief

Record the audience, the task they must complete, the tone, one distinguishing interaction and the real artifacts the project can show. Verify claims, permissions and dates before using footage or metrics. Save a representative baseline for desktop and mobile.

## Compare directions

Sketch three different layouts. Rank them on identity, findability, small screens and accessibility. Use a creative planner when available. Record the choice, the tradeoffs and the project’s tokens in DESIGN.md using the [Google format](https://github.com/google-labs-code/design.md). An existing product may already have a system.

## Build and critique

1. Use the [Unslop UI playbook](https://github.com/JCarterJohnson/vibecoded-design-tells) and [heydamir review](https://github.com/heydamir/unslop) to check repetitive headings, staged claims, excess labels and layout habits. Keep purposeful repetition such as navigation.
2. Build the first useful action. Keep real links intact. Treat demonstrations as local examples, preserve keyboard alternatives and defer video playback to a deliberate gesture.
3. Hand the revision and original brief to an independent reviewer when available. Follow [Impeccable](https://github.com/pbakaus/impeccable) critique and audit principles. First judge whether the work belongs to this person, then test readability, interaction, responsive behavior and performance. Flag defects with their impact, page and reproduction steps.
4. Borrow the 390, 768 and 1440 pixel checks from [Slop Bench](https://github.com/dailydotdev/slop-bench). Test zoom, reduced motion, tab order, internal anchors, missing fonts, loading failures, images and video. Keep scanner results separate from functional tests. A low score cannot establish human preference.
5. Report which build you observed and any missing checks. Where possible, ask a first-time visitor who built the site, what they do and how to contact them after five seconds.

## Commander example

For a review, include the target URL or local preview, the commit, the user goal and the words “run the design review” in the objective. Supply this file as context. Use a planning pass for open design questions, followed by implementation in a writable project and a fresh review of the resulting build. Where Commander has no project entry, use read-only feedback and keep the implementation in the actual source repository.
