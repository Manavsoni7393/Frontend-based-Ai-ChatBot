function sendmessage(){
    let input = document.getElementById("userinput").value;
    let chatbox = document.getElementById("chatbox");

    chatbox.innerHTML += "<div class='message user'><b>You:</b> "+input+"</div>";

    let reply="";

    if(input.toLowerCase()=="hello"){
        reply="Hello Student ";
    }

    else if(input.toLowerCase()=="course"){
        reply="We teach AI ChatBot ";
    }

    else if(input.toLowerCase()=="fees"){
        reply="₹30,000 ";
    }

    else if(input.toLowerCase()=="bye"){
        reply="Goodbye ";
    }

    else if(input.toLowerCase()=="detail"){
        reply="We teach HTML, CSS, JavaScript, Python, R programming and more ";
    }

    else if(input.toLowerCase()=="html"){
        reply="HTML (HyperText Markup Language) is the basic language used to create and structure content on web pages.It uses tags to organize elements like text, images, links, and headings so browsers can display them properly.";
    }

    else if(input.toLowerCase()=="css"){
        reply="CSS (Cascading Style Sheets) is used to style and design web pages created with HTML.It controls colors, layouts, fonts, and spacing to make the website look attractive and responsive.";
    }

    else if(input.toLowerCase()=="javascript"){
        reply="JavaScript is a programming language used to make web pages interactive and dynamic.It allows you to add features like animations, form validation, and real-time updates on a website."; 
    }

    else if(input.toLowerCase()=="python"){
        reply="Python is a high-level programming language known for its simple and readable syntax.It is widely used for web development, data analysis, automation, and artificial intelligence.";
    }
 
    else if(input.toLowerCase()=="r"){
        reply="R is a programming language designed for statistical computing and data analysis.It is widely used for data visualization, research, and working with large datasets.";
    } 
 
    else if(input.toLowerCase()=="java"){
        reply="Java is a versatile, object-oriented programming language used to build applications for web, mobile, and desktop platforms. It is known for its portability, allowing programs to run on any system with a Java Virtual Machine (JVM).";
    }

    else if(input.toLowerCase()=="course duration"){
        reply="8 months ";
    }

     else if(input.toLowerCase()=="contact"){
        reply="xxxxxxxxxx";
    }

    else if(input.toLowerCase()=="location"){
        reply="Raj Computer Academy Gorai";
    }

    else if(input.toLowerCase()=="timing"){
        reply="Any Time Between 2:00PM to 7:00PM";
    }

      else if(input.toLowerCase()=="email"){
        reply="xxxxxxxx@gmail.com";
    }
 

     else if(input.toLowerCase()=="which language should i learn first"){
        reply="HTML should be learned first because it is the foundation of all web pages and defines their structure.Understanding HTML makes it easier to learn CSS and JavaScript, which build on it for styling and interactivity.";
    }

     else if(input.toLowerCase()=="what is coding"){
        reply="Coding is the process of writing instructions that a computer can understand and execute.It is used to create software, websites, apps, and automate tasks.";
    }

     else if(input.toLowerCase()=="what is frontend"){
        reply="Frontend refers to the part of a website or application that users see and interact with.It is built using technologies like HTML, CSS, and JavaScript to create the layout, design, and user experience.";
    }

     else if(input.toLowerCase()=="what is backend"){
        reply="Backend refers to the part of a website or application that works behind the scenes to handle data and logic.It manages servers, databases, and application processes to ensure everything runs smoothly.";
    }

     else if(input.toLowerCase()=="certificate available"){
        reply="Yes, a certificate will be provided after successfully completing the course.It can be used to showcase your skills and improve your career opportunities.";
    }
 

    else{
        reply="Sorry, I don't understand ";
    }

    setTimeout(function(){
        chatbox.innerHTML += "<div class='message bot'><b>Bot:</b> "+reply+"</div>";
        chatbox.scrollTop = chatbox.scrollHeight;
    },500);

    document.getElementById("userinput").value="";
}