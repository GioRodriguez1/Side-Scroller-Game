## Repo and Codebase Organization

The repo is seperated into multiple folders:

-Source Code
-Assets
-Tests
-Documentation
-AI logs

The actual game is inside the `src` folder. `Main.ts` is for starting the game and in it creates `GameManager`. `GameManager.ts` has control of the state of the game and is in charge of the sprite's actions like moving and jumping around. `GameManager.ts` works with `GameMap.ts` and is in charge of all miscellaneous items like powerups, enemies, physics/collisions, backgrounds, and how the portal works. `sprites` has the classes of each player, different mobs, and powerups.

`assets` folder has all images, sounds, backgrounds, and map files that are used in the game. `assets.json` has a list of the files that need to be loaded. `resources.json` connects the above stated files to the resources and symbols used in the map. `ResourceManager.ts` is in charge of the resources which work with `GameMap` in order to create the correct objects when reading each map.

When the game is run, during a frame `draw()` calls `GameManager` to update and draw the game. `GameMap` updates the sprite, movements, and checks for any collisions. The input systems checks the keyboard inputs. `GameManager` processes the action. Once the game is updated, `GameMap` calculates the parallax background position and draws the background, tiles, enemies, powerups. This process loops when the game is running.

## AI Tools Used 

### ChatGPT
I used GPT-5.6 Sol Image generator to create all the backgrounds. I asked it to generate the space themed images of Bascom hill, Camp Randal, and Kohl Center.

I also used GPT-5.6 Sol Image generator for drawing the sprite which is an astronaut version of bucky badger in order to fit the style of space.

## Best Practices Learned

This project made me understand how important version control when working with a team. I never understood why we create branches before this project, but now I do.

I learned how important CI/CD and testing. I had to run tests before pushing my code in order to not break anything throughout our code.

I definetly learned how to use AI effectively when software developing. Claude code helped me how each file works before editing it. Also Chatgpt helped to generate the images.