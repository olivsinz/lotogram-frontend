import API from "./API";

export default {
  status: false,
  socket: null,
  connect: function () {
    new Echo({
      broadcaster: "pusher",
      key: process.env.VUE_APP_PUSHER_APP_KEY,
      cluster: process.env.VUE_APP_PUSHER_APP_CLUSTER,
      forceTLS: true,
      authorizer: (channel) => {
        return {
          authorize: (socketId, callback) => {
            API.post(
              "broadcasting/auth",
              {
                socket_id: socketId,
                channel_name: channel.name,
              },
              (res) => {
                callback(false, res.data);
              },
              (err) => {
                callback(true, err);
              }
            );
          },
        };
      },
    });
  },
  on: function () {},
  off: function () {},
};
