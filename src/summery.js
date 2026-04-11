/***
 * How to get form data Using React ==>
 *      1. Simple form
 *      * handleSubmit=()=>{
 *      e.preventDefault();
 *      e.target.[name of the input field].value;
 * }
 *    * onSubmit={handleSubmit}
 *
 *      2. use form action and formData in action handler
 *      const handleAction =(formData)=>{
 *      formData.get('name of the input field')
 * 
 *      * <form action={handleAction}>    
                <input type="text" placeholder='your name' name='name' />
 * }
 * 
 *      3. controlled component: 
 *      const [email, setEmail] = useState("");
 *      const handleEmailOnChange = (e) => {
        setEmail(e.target.value);
  };
 *      *<input
          type="email"
          onChange={handleEmailOnChange}
          value={email}
          name="email"
          placeholder="Email"
          required
        />

        * 4. Uncontrolled component : 
        *Using ref to get data;
        const emailRef = useRef('');

        <input type="email" ref={emailRef} name="email" id="" />
        <br />

        * 5.Using own hook;
        *create a hook using useState;
        *set a parameter;

        *const [fieldValue, setFieldValue] = useState(defaultValue);
        
          const handleFieldOnChange = (e) => {
            setFieldValue(e.target.value);
          };
          return [fieldValue, handleFieldOnChange];

        *6.
 */
