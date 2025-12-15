/* Gradient animated background for the whole body */
body {
  margin: 0;
  font-family: Arial, sans-serif;
  background: linear-gradient(270deg, #1e3c72, #2a5298, #1e3c72);
  background-size: 600% 600%;
  animation: GradientAnimation 15s ease infinite;
  color: #fff;
}

@keyframes GradientAnimation {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

/* Navigation styling */
nav {
  background: rgba(0, 0, 0, 0.5);
  padding: 10px;
  text-align: center;
}

nav ul {
  list-style: none;
  margin: 0;
  padding: 0;
}

nav ul li {
  display: inline-block;
  margin: 0 15px;
}

nav ul li a {
  color: #fff;
  text-decoration: none;
  font-weight: bold;
}

/* Container for content */
.container {
  padding: 20px;
}

/* Flash messages */
.flash {
  padding: 10px;
  margin: 10px 0;
  border-radius: 5px;
}

.flash.error {
  background-color: #e74c3c;
}

.flash.success {
  background-color: #2ecc71;
}

/* Solar System Animation (always visible in the background) */
.animation-container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: -1;
}

.solar-system {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 200px;
  height: 200px;
}

.sun {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 40px;
  height: 40px;
  background: yellow;
  border-radius: 50%;
  transform: translate(-50%, -50%);
  box-shadow: 0 0 20px rgba(255, 255, 0, 0.8);
}

.orbit {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 150px;
  height: 150px;
  margin: -75px;
  border: 1px dashed rgba(255, 255, 255, 0.5);
  border-radius: 50%;
  animation: rotateOrbit 10s linear infinite;
}

.moon {
  position: absolute;
  top: 0;
  left: 50%;
  width: 20px;
  height: 20px;
  background: lightgray;
  border-radius: 50%;
  transform: translate(-50%, -50%);
}

@keyframes rotateOrbit {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
