# 20+ Implementation Phases

1. Define the adventure premise and two-stage objective.
2. Set the 960×600 Canvas coordinate system.
3. Create the responsive HTML page shell.
4. Establish the dark amphitheater visual theme.
5. Add the Canvas renderer and animation loop.
6. Separate configuration from runtime state.
7. Define Stage 1 relay-node coordinates and beat offsets.
8. Add the master beat progress indicator.
9. Implement split left/right relay input.
10. Add pointer and touch input support.
11. Calculate beat phase and timing windows.
12. Add hit, miss, streak, and score feedback.
13. Add synthesized audio feedback and mute control.
14. Implement Stage 1 goal and completion state.
15. Define Stage 2 multi-node relay layout.
16. Add the tilting beam and crystal payload.
17. Implement crystal position, velocity, and recentering.
18. Add off-beat dampener warning/active states.
19. Add stability damage and lose conditions.
20. Implement Stage 2 completion and restart flow.
21. Add HUD, controls guidance, and stage labels.
22. Test keyboard, mouse, touch, win, lose, and restart flows.
23. Document the project structure and Antigravity launch steps.
24. Prepare the project for Git version control and future expansion.

## Test checklist
- [ ] Open `index.html` through a local static server.
- [ ] Enter starts Stage 1.
- [ ] Left and right strikes register independently.
- [ ] Beat-window hits increase progress.
- [ ] Misses reduce stability.
- [ ] Stage 1 completion unlocks Stage 2.
- [ ] Stage 2 includes three relays, dampener pulses, and beam balancing.
- [ ] Stability reaching zero produces a lose state.
- [ ] Restart returns to the title screen.
- [ ] Sound toggle works.
