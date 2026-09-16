# Repo and Codebase Organization

In this repo there are 8 typescript files that live in the src folder.

**Main.ts** is the entry point of the program and it starts and runs the game. The draw function is the game loop that consistently updates the game over and over. Main.ts also has keyboard handling to toggle the menu with m and esc toggles fullscreen.

**GameManager.ts** serves as the top level controller of the program. It keeps track of whether the game is loading, running, finished, or if it's in the menu. When GameManager is constructed it creates the major systems that include the resources, input manager, settings, soundManager, and the movements.

**GameAction.ts** keeps track of what a key is doing. There are 4 states including released, begin_press, pressed, and end_press.

**GameMap.ts** is where most of the game happens. It owns the tiles, sprites, player, background, levels, lives and more. It does a lot of the game mechanics like the parallax backgrounds, moving sprites and collisions. The game maps are loaded from the txt files that are stored in the assets/maps folder. GameMap.initialize() reads each line in the file and it treats each character differently depending on what it is. The tiles are A-Z and sprites are a-z.

**ResourceManager.ts** loads the game's assets and turns them into resources that can be used by the rest of the game.

**Settings.ts** is separate from the gameplay it just creates the settings menu and logic for toggling music, event sounds and fullscreen.

**SoundManager.ts** currently does nothing.

**InputManager.ts** connects physical actions to keys.

Overall the flow of this game is Main.ts starts the game and calls the update and draw functions every frame. GameManager.ts connects all the parts of the game like the map, input, resources, and settings. Then the resource manager loads the assets that the game needs like the images, sounds, maps, and sprites. GameMap.ts handles most of the gameplay which includes the shield powerup, movement, enemies and collisions. During a normal game frame, Main.ts tells the GameManager to update the game. The GameManager updates the map, checks the player's keyboard using InputManager, and processes those inputs to do things like move or jump. After everything is updated, the game is drawn to the screen using the new positions and states of the player and other objects.

## AI Tools Used

During this project I relied on Claude to learn and explore the codebase. I also relied on Claude to produce the code and fix any bugs. Claude was great for exploring the code base and writing most of the code. However I think an area where it fell short was when I prompted it to redo the first map so I could meet the requirements for T7. In both map1 and map2 it often created structures with gaps that were not separated with enough space for the player to fit through. Although my prompt which I have included below is not the greatest, I felt that it would be a lot easier for me to make changes to the map myself to have more control over the map.

change up map1.txt. Add a lot of UFO's and aliens. also change the structure of the map to have a lot of elevated tiles that the player can jump to.

**The log for this chat can be found here: ai_log/2026-09-15_13-38-48_1cc64c0a.md**

Another AI tool I used was ChatGPT. ChatGPT created all of the assets for me including the alien spritesheet, the creatures, UFO's, and the shields. Initially it was a struggle to get images that I could actually use together as frames. But to pull this off and get good looking images I prompted Claude to produce very detailed image generation prompts that I could give ChatGPT to get several images and create good looking frames. 

**The AI log for ChatGPT can be found in docs/grodriguez34-chatgpt-session.md**

## Best Practices Learned

During this project I got my first real experience with working in an unfamiliar codebase. It was definitely challenging trying to come up with good prompts to get information that I can easily digest. For the next project I will have templates for prompts that I can use to get more useful information out of all my prompts. It was also my first time working with Claude and learning how to configure it to not instantly write code was a challenge. Before this I had some experience with git, but now I feel more comfortable working in my own branches and merging into main. I think creating a process document for git will be very beneficial to understand what commands I should run depending on the state of main and my own branch. But after this project I feel like I understand version control on a deeper level. Overall I am excited to become more efficient with Claude, I feel like I have barely scratched the surface with the potential it has.




