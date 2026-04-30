# Stardew Valley Compendium

## New Features!
You can now use keywords to better filter and search your tasks.
For example, if you're looking for Fishing or Farming in the title of your tasks, you can now do this 
Example: /tasks?keyword=Fishing or /tasks?keyword=Farming

## What This Project Does
This is a simple API built with Express and MongoDB.
It allows users to create, read, update, and delete Stardew Valley objects.
As of now, there is only crops and tasks to create, read, update, and delete.
This was created to condense the Stardew Wiki into something easier to use and read.

## Tech Stack
- Node
- Express
- MongoDB

## How to Run It Locally
1. Run npm install
2. Make sure MongoDB is running
3. Run node server.js
4. Test routes in Postman

## Deployed Link
https://cst218-api-project-60ft.onrender.com

## Authorization Endpoints
POST /auth/register
Post /auth/login
GET /profile (protected)

## Main Endpoints (protected)
GET /crops 
GET /crops/id 
POST /crops 
PUT /crops/:id 
DELETE /crops/:id 

GET /task
POST /task
PUT /task/:id
DELETE /task/:id

## Example Models
Register/Login
{
  "email": "stardew@helper.com",
  "password": "password123"
}

Crop
{
  "skill": "Farming",
  "cropName": "Parsnip",
  "cropType": "Vegetable",
  "spring": true,
  "summer": false,
  "fall": false,
  "winter": false,
  "regrowth": false,
  "growPeriod": 4,
  "regrowthPeriod": 0,
  "sellPrice": 35,
  "userId": "ID"
}
