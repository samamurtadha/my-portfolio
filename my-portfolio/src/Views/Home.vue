
<script setup>
import MyPic from '../assets/myPic.jpg'
</script>

<template>

  <div class="container">
    <h1>Welcom to My Portfolio</h1>
    
    <div>
      <img :src="MyPic" alt="my-picture"  class="my-pic">

      <h1>I am Samaa murtadha</h1>
      <h3>UX/UI Designer</h3>

      <div class="btns">
        <button class="hire-btn">Hire Me</button>
        <button class="view-btn">View My Projects</button>
      </div>
    </div>

  </div>
</template>

<style>
.container{
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  margin-top: 76px;
}

.my-pic{
  width: 200px;
  border-radius: 290px;
  margin-top: 50px;
}

h1{
  text-align: center;
}

h3{
  color: #d01bf09a;
}

.btns{
  display: flex;
  justify-content: center;
  gap:28px;
  padding-top: 26px;
}

.hire-btn{
  background-color: #d01bf09a;
  padding: 9px 19px;
  border: none;
  border-radius: 3px;
  cursor: pointer;
  font-weight: 600;
  transition: background-color 500ms ease;
}

.hire-btn:hover{
  background-color: #fd35f39a;
}

.view-btn{
  padding: 9px 15px;
  border:solid 1px;
  border-radius: 3px;
  cursor: pointer;
  font-weight: 600;
  transition: background-color 500ms ease;
}

.view-btn:hover{
  background-color: #fd35f39a;
  border: none;
}
</style>


