import API from "@/utils/API";
let user = API.user();

export const authRequired = (to, from, next) => {
  API.getEnumList(() => {
    if (user) {
      if (user.has_tfa && !user.settings) {
        next("/verification?type=" + user.tfa_method);
      } else if (user.password_change_required) {
        next("/change-password");
      } else if (!user.email_verified_at) {
        next("/email-verification");
      }
      else {
        if (API.getEnumByID("user_type", user.type).key != "user") next();
        else {
          if (to.path.indexOf("/account") != -1) {
            next();
          } else {
            // TODO change the starting page for the user type
            next("/account");
          }
        }
      }
    } else {
      localStorage.removeItem("enums");
      localStorage.removeItem("user");
      next("/login");
    }
  });
};

export const noAuth = (to, from, next) => {
  API.getEnumList(() => {
    if (user && user.has_tfa && !user.settings) {
      next("/verification?type=" + user.tfa_method);
    }
    else if (API.user().email_verified_at) next("/");
    next();
  });
};

export const guest = (to, from, next) => {
  API.getEnumList(() => {
    if (user && user.has_tfa && !user.settings) {
      next("/verification?type=" + user.tfa_method);
    }
    else
      next();
  });
};

export const beforeAuth = (to, from, next) => {
  API.getEnumList(() => {
    if (!user.email_verified_at) {
      next("/email-verification");
    }
    else if (API.user().settings) next("/");
    next();
  });
};
