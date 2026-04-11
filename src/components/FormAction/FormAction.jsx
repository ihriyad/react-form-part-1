import React from 'react';

const FormAction = () => {
    const handleAction=(formData)=>{
        console.log(formData.get("name"));
        console.log(formData.get('email'));
    }
    return (
        <div>
            <form action={handleAction}>    
                <input type="text" placeholder='your name' name='name' />
                <input type="email" name="email" placeholder='your email' id="" />
                <input type="submit" value="Submit" />
            </form>
        </div>
    );
};

export default FormAction;