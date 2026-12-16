/**
 * i think this will work??
 * i have no idea
 * please tell me ive done it right
 */

const UserManager = require("../../../../db/UserManager");

/**
 * @typedef {Object} Utils
 * @property {UserManager} UserManager
 */

/**
 *
 * @param {any} app Express app
 * @param {Utils} utils Utils
 */
module.exports = (app, utils) => {
    app.post(
        "/api/v1/users/toggleverifiedemail",
        utils.cors(),
        async function (req, res) {
            const packet = req.body;

            const token = String(packet.token);

            const target = String(packet.target);
            const enabled = String(packet.enabled) === "true";

            if (!token || !target) {
                utils.error(res, 400, "Missing token or target");
                return;
            }
            const username = login.username;

            const login = await utils.UserManager.loginWithToken(token);
            if (!login.success) {
                utils.error(res, 400, "Reauthenticate");
                return;
            }
            if (!login.isAdmin) {
                utils.error(res, 403, "Unauthorized");
                return;
            }

            await utils.UserManager.toggleVerifiedEmail(target, enabled);

            utils.logs.sendAdminUserLog(
                username,
                target,
                "Admin has updated user's verified email status.",
                0x3d4ddc,
            );

            res.status(200);
            res.header("Content-Type", "application/json");
            res.send({ success: true });
        },
    );
};
