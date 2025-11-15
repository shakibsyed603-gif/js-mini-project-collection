// async_demo.js

function wait(ms) {
  return new Promise(resolve => {
    setTimeout(() => resolve(`Waited ${ms}ms`), ms);
  });
}

// Using .then()
wait(500).then(msg => console.log("then:", msg));

// Using async/await
async function demo() {
  console.log("before await");
  const res = await wait(700);
  console.log("after await:", res);
}
demo();

// Promise.reject demo
async function failing() {
  try {
    await Promise.reject(new Error("Something went wrong!"));
  } catch (e) {
    console.log("caught:", e.message);
  }
}
failing();
