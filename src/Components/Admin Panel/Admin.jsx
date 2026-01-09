import '../Admin Panel/Admin.css'
// import Banner from '../Banner/banner';
 function Admin() {

  const handleChange=(e)=>{

    let fileSrc= URL.createObjectURL(e.target.files[0]);
    
     
    document.getElementById("div").style.backgroundImage=`url(${fileSrc})`;

  }
    
    
    
    
    
  return (
    <div >
      
        <h1>Banner page</h1>
        
        <input type="file" name="file" accept='image/*' multiple id="file" onChange={handleChange} />
        <div id='div' >

        </div>

        
<div>


</div>
       

    </div>
  );
}

 
export default Admin; 