export const authConfig = {
    pages: {
        signIn: "/login"
    },
    providers: [],

    callbacks: {

        jwt({token, user, trigger, session}) {

            if (user) {

                token.id = user.id;
            }

            if (trigger === "update" && session) {
                if (session.name) {
                  token.name = session.name;
                }
                if (session.image) {
                  token.picture = session.image;
                }
            }
       
            return token
        },

        session({session, token}) {

            if (session.user && token.id) {

                session.user.id = token.id;
            }

            return session
        }
    }
}