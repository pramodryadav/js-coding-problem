const joinString = (str,char)=>{
    let mod= str.replace(/[A-Z]/g,(ele,i)=>{
        console.log("i",i);
        if(i===0) return ele; 
        return char + ele
    });
    console.log("str",mod);
    
}

joinString("ILoveProgramming","*")