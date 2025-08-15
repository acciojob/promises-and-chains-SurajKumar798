//your JS code here. If required.
const form = document.getElementById('myForm');

form.addEventListener('submit', (e)=>{
	e.preventDefault();
	const age = document.getElementById('age').value.trim();
    const name = document.getElementById('name').value.trim();
	 if(!age || !name){
		 alert('Please enter valid details.');
		 return;
	 }

    new Promise((resolve, reject)=>{
     if(parseInt(age) >= 18){
		 setTimeout(()=>{
			 resolve(`Welcome, ${name}. You can vote.`);
		 },4000)
		 
	 }else{
		 setTimeout(()=>{
			  reject(`Oh sorry ${name}. You aren't old enough.`);
		 },4000)
		
	 }
 })
	
	.then(msg=> alert(msg))
	.catch(err=> alert(err));
});




