import { createRouter, createWebHistory } from 'vue-router';
import { authRequired, noAuth, guest } from '../utils/RouterController';
import { modules } from '../constans/config';

export const routes = [
  {
    path: '/buy-tickets',
    beforeEnter: guest,
    component: () => import('../views/main/competition/BuyTickets'),
  },
  {
    path: '/',
    component: () => import('../layout/main/'),
    children: [
      // {
      //   path: "",
      //   component: () => import("../views/main/home/"),
      // },
      {
        path: '',
        beforeEnter: guest,
        component: () => import('../views/main/competition/'),
      },
      {
        path: '/competition/:id',
        component: () => import('../views/main/competition/Show'),
      },
      {
        path: 'login',
        beforeEnter: noAuth,
        component: () => import('../layout/main/Login.vue'),
      },
      {
        path: 'register',
        beforeEnter: noAuth,
        component: () => import('../layout/main/Register.vue'),
      },
      {
        path: '/forgot-password',
        component: () => import('../layout/main/ForgotPassword.vue'),
      },
      {
        beforeEnter: guest,
        path: 'change-password',
        component: () => import('../layout/main/ChangePassword.vue'),
      },
      {
        beforeEnter: guest,
        path: 'email-verification',
        component: () => import('../layout/main/EmailVerification.vue'),
      },
      {
        beforeEnter: guest,
        path: 'verification',
        component: () => import('../layout/main/Verification.vue'),
      },
    ],
  },
  {
    path: '/admin',
    component: () => import('../layout/app/'),
    beforeEnter: authRequired,
    children: [
      {
        path: 'settings',
        component: () => import('../views/app/settings/index'),
        meta: modules['group.settings'],
        redirect: '',
        children: [
          {
            path: 'user',
            component: () => import('../views/app/settings/user/index'),
            meta: modules['user.index'],
          },
          {
            path: 'user/create',
            component: () => import('../views/app/settings/user/Create'),
            meta: modules['user.store'],
          },
          {
            path: 'user/:id/edit',
            component: () => import('../views/app/settings/user/Create'),
            meta: modules['user.update'],
          },
          {
            path: 'user/:id',
            component: () => import('../views/app/settings/user/Show'),
            meta: modules['user.show'],
          },
          {
            path: 'role',
            component: () => import('../views/app/settings/role/index'),
            meta: modules['role.index'],
          },
          {
            path: 'role/create',
            component: () => import('../views/app/settings/role/Create'),
            meta: modules['role.store'],
          },
          {
            path: 'role/:id/edit',
            component: () => import('../views/app/settings/role/Create'),
            meta: modules['role.update'],
          },
          {
            path: 'role/:id',
            component: () => import('../views/app/settings/role/Show'),
            meta: modules['role.show'],
          },
          {
            path: 'tag',
            component: () => import('../views/app/settings/tag/index'),
            meta: modules['tag.index'],
          },
          {
            path: 'tag/create',
            component: () => import('../views/app/settings/tag/Create'),
            meta: modules['tag.store'],
          },
          {
            path: 'tag/:id/edit',
            component: () => import('../views/app/settings/tag/Create'),
            meta: modules['tag.update'],
          },
          {
            path: 'tag/:id',
            component: () => import('../views/app/settings/tag/Show'),
            meta: modules['tag.show'],
          },
          {
            path: 'history',
            component: () => import('../views/app/settings/history/index'),
            meta: modules['history.index'],
          },
          {
            path: 'history/:id',
            component: () => import('../views/app/settings/history/Show'),
            meta: modules['history.show'],
          },
        ],
      },
      {
        path: 'loading',
        component: () => import('../views/app/Loading'),
      },
    ],
  },
  {
    path: '/account',
    component: () => import('../layout/me/'),
    redirect: '/account/wallet',
    beforeEnter: authRequired,
    children: [
      {
        path: 'support',
        component: () => import('../views/me/support/'),
        meta: modules['support.index'],
      },
      {
        path: 'wallet',
        component: () => import('../views/me/wallet/'),
        meta: modules['my_wallet.index'],
      },
      {
        path: 'ticket',
        component: () => import('../views/me/ticket/'),
        meta: modules['my_ticket.index'],
      },
      {
        path: 'transaction',
        component: () => import('../views/me/transaction/'),
        meta: modules['my_transaction.index'],
      },
      {
        path: 'bonus',
        component: () => import('../views/me/bonus/'),
        meta: modules['my_bonus.index'],
      },
      {
        path: 'account',
        component: () => import('../views/me/account/'),
        meta: modules['my_account.index'],
      },
    ],
  },
  {
    path: '/:pathMatch(.*)',
    component: () => import('../layout/app/404'),
  },
];

const router = createRouter({
  history: createWebHistory('/'),
  routes,
  linkActiveClass: 'active',
  linkExactActiveClass: 'exact-active',
});

export default router;
