{

    // type guards
    type NormalUser = {
        name: string;
    }

    type AdminUser = {
        name: string;
        role: "admin";
    }

    const getUser = (user: NormalUser | AdminUser): string => {
        if ("role" in user) {
              return `I am an admin and my role is ${user.role}`;   
        } else {
              return "I am a normal user";
        }
     } 




}