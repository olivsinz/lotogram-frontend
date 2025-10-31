import { modules } from "@/constans/config";
import router from "@/router";

export default {
    icon(notification) {
        return modules[notification.module]
            ? modules[notification.module].icon
            : "bell";
    },
    goTo(notification) {
        if (modules[notification.module]) {
            this.visible = false;
            if(notification.payload.channel){
                router.push(
                    modules[notification.module].path+"/channel/"+notification.payload.channel.id
                );
            }
            else{
                router.push(
                    modules[notification.module].path.replace(
                        ":id",
                        "uuid" in notification.payload ? notification.payload.id : notification.payload.payload.uuid
                    )
                );
            }
        }
        else {
            return false;
        }
    },
    isClickable(notification) {
        if(modules[notification.module]){
            return true;
        }
        return false;
    }
}