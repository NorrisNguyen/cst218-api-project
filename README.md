# Stardew Valley Compendium

## New Features!
You can now use keywords to better filter and search your tasks.
For example, if you're looking for Fishing or Farming in the title of your tasks, you can now do this 
Example: /tasks?keyword=Fishing or /tasks?keyword=Farming

## What This Project Does
This is a simple API built with Express and MongoDB.
It allows users to create, read, update, and delete Stardew Valley objects.
This was created to condense the Stardew Wiki into something easier to use and read.

## How to Run It
1. Run npm install
2. Make sure MongoDB is running
3. Run node server.js
4. Test routes in Postman

## Main Routes
GET /crops
GET /crops/id
POST /crops
PUT /crops/:id
DELETE /crops/:id
