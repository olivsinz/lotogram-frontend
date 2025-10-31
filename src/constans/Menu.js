import { modules } from "./config";

export const AdminMenu = [
    {
        key: "menu.home",
        path: "/",
        hasPermission: false,
        icon: "home-lg-alt",
        children: [
            {
                key: "menu.dashboard",
                path: "/",
                hasPermission: false,
                icon: "tachometer-alt",
            },
            {
                key: "menu.calendar",
                path: "/calendar",
                hasPermission: "appointment.me",
                icon: "calendar-heart",
            },
        ],
    },
    {
        key: "menu.settings",
        path: "/admin/settings",
        hasPermission: false,
        icon: "users-cog",
        children: [
            {
                hasPermission: false,
                ...modules["user.index"],
            },

            {
                hasPermission: false,
                ...modules["role.index"],
            },

            {
                hasPermission: false,
                ...modules["history.index"],
            },
        ],
    },
    {
        key: "menu.pref",
        path: "/operation",
        hasPermission: false,
        icon: "gears",
        children: [

            {
                hasPermission: false,
                ...modules["tag.index"],
            },

        ],
    },

];

export const UserMenu = [
    {
        key: "menu.me",
        path: "/account",
        hasPermission: false,
        icon: "user",
        children: [
            {
                hasPermission: false,
                ...modules["my_wallet.index"],
            },
            {
                hasPermission: false,
                ...modules["my_transaction.index"],
            },
            {
                hasPermission: false,
                ...modules["my_bonus.index"],
            },
            {
                hasPermission: false,
                ...modules["my_ticket.index"],
            },
            {
                hasPermission: false,
                ...modules["my_account.index"],
            },
        ],
    },
    {
        key: "menu.other",
        path: "/account",
        hasPermission: false,
        icon: "user",
        children: [
            {
                hasPermission: false,
                key: "menu.support",
                icon: "headset",
                path: "/account/support",
            },
        ],
    },
];