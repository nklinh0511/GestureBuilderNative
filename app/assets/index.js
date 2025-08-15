export const description1 = "This app uses the Tensorflowjs and MediaPipe Handpose library, along with the Fingerpose library to detect previously defined gestures from a webcam. It also takes in user input to generate custom gestures.";

export const description2 = "So how would you use this app? First of all, place your hand in front of the webcam and notice the knuckle points on your hand being drawn out. This is the handpose detection part of the app. There is also a default I-love-you gesture that I coded into the program that you can try. From there on, you can use our custom gesture builder to build out your own custom gestures using two different methods:";

export const description3 = "First of all, the Gesture Builder integrated into the website. The Gesture Builder takes in user input for each finger of the intensity of the curl and the direction to generate a gesture that the model can detect. Each of this description will be assigned a point of 1.0. How well your hand matches up to your described gesture will determine how high the score will be on a scale of 1-10 (5 fingers, each one will have 2 points, 1 for the curl intensity and 1 for the direction). ";

export const description5 = "The second function is the Gesture Data Builder, which takes in user input from a mobile app (the one that you are using right now!). Navigate to the Gesture Builder part of this app to send in your input from your phone (remember to give it a memorable and descriptive name), which will then be stored in an online database. Afterwards, search the EXACT gesture name in the search bar of the Gesture Data Builder. All that's left is to try your hand again and watch it be detect!";

export const description6 = "Common problems that might arise and why:";

export const description7 = "1. The app gets similar gestures mixed up with each other: This is due to the fact that the fingerpose library uses a score system to evaluate the likeliness of a gesture. If the scores of your hand compared to two or more of the defined gestures is similar the model gets confused. The way to solve this is to adhere to your defined gesture as best as you can (for example for the I_love_you gesture, keep your hand straight and make defined curls with your middle and ring finger).";

export const description8 = "2. The app can't find your gestures from the search function: Make sure to type in your exact gesture name with the correct spacing and capitalization. If you forget your gesture name, you can look up your input in the gesture submitted section of the app.";

export const description9 = "3. The web gesture builder function doesn't reload automatically: It should reload after new input but if it doesn't, try reloading the page again.";