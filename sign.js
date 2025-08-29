$(document).ready(function(){
$("#ignup").validate({
    rules: {
        fname: {
            required:true,
            minlength:3,
        },
        sname: {
           required:true,
           minlength:3,
        },
        email:{
          required:true,
          minlength:5,
        },
        password:{
          required:true,
          minlength:8,
        },
        date:{
            required:true,
        },
        month:{
            required:true,
        },
        year:{
            required:true,
        },
        Gender:{
            required:true,
        }
    },
    messages:{
        fname:{
            required:"please enter the first name",
            minlength:"please enter five letters for first name",
        }
    }
    
}
)
});