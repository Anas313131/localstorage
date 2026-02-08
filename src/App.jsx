import React from 'react'

const App = () => {


  // First we have to set the item using localstorage.setitem and after the storage if
  //  we want a particular array of item with a particular key and a value ('user','anas')we 
  // have to get it by using localstorage.getitem and suppose we have to print it on console 
  // then we have to first convert the array of items using JSON.stringify method and display
  //  it on console using JSON.parse method.


 localStorage.setItem('user','anas')
 localStorage.setItem('age','14') 


 const us = localStorage.getItem('user')
 const ag = localStorage.getItem('age')
 console.log(us, ag);

const obj = {
  'user':'anas',
  'age':'24',
  'location':'delhi'
}

const ob = localStorage.setItem('object', JSON.stringify(obj))

// two method either make a variable and then parse it or console it and inside bracket use the parse method.
const get = JSON.parse(localStorage.getItem('object')) 
console.log(JSON.parse(get));




// localStorage.clear()  to clear the localstorage 
// localStorage.removeItem('user') to clear a specific item in a localstorge




 
  return (
    <div>
      <h1>HELLO PAPAGERA </h1>
    </div>
  )
}

export default App
