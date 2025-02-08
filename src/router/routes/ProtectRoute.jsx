import { Suspense, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

function ProtectRoute({ route, children }) {
  // Fetch the role and user info data from the redux state store
  const { role, userInfo } = useSelector((state) => state.auth);

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!userInfo) {
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 2000); // Wait for 2 seconds

      return () => clearTimeout(timer);
    } else {
      setIsLoading(false);
    }
  }, [userInfo]);

  if (isLoading) {
    return <div>Loading...</div>; // Or any loading indicator
  }

  if (!role) {
    // If the role is not present in the state store, user is not logged in
    // Redirect to login page
    console.log("Not logged in, redirecting to login");
    return (
      <Navigate
        to="/login"
        replace
      />
    );
  } else if (role) {
    // If the role is present in the state store, user is logged in
    // Check if the route has the role property
    if (route.role) {
      // If the route has the role property, check if the role matches with the user role

      if (userInfo) {
        // When user info exists, this means that the user is logged in successfully

        if (userInfo.role === route.role) {
          // When the user info role is matched with the route role, check if the route status is present
          // console.log("Route and UserInfo role match");

          if (route.status) {
            if (route.status === userInfo.status) {
              // When the userInfo status and route status match, the user should be able to access the route
              // The current user status is pending, so they cannot match the active routes.

              // console.log("route status", route.status);
              return <Suspense fallback={null}>{children}</Suspense>;
            } else {
              // When the userInfo status and route status do not match, check the user status

              if (userInfo.status === "pending") {
                // If the user status is pending, the user is redirected to the account-pending page

                return (
                  <Navigate
                    to="/seller/account-pending"
                    replace
                  />
                );
              } else {
                // If the user status is not pending, the user is redirected to the account-inactive page

                return (
                  <Navigate
                    to="/seller/account-inactive"
                    replace
                  />
                );
              }
            }
          } else {
            // When the route does not have the status property, the user should be able to access the route
            // Orders and Support Chat routes do not have a status
            // These are the routes the seller can access with the account as pending

            // console.log("route status, expected undefined", route.status);
            return <Suspense fallback={null}>{children}</Suspense>;
          }
          // console.log("route role", route.role);
        } else {
          // When the user info role does not match with the route role, check if the route has the visibility property.
          // Routes with the visibility property do not have the status property

          if (route.visibility) {
            if (route.visibility.some((r) => r === userInfo.status)) {
              // When the route visibility matches the current user status, then the user should be able to access the account.
              // console.log("userInfo status", userInfo.status);
              // console.log("Route visibility", route.visibility);

              return <Suspense fallback={null}>{children}</Suspense>;
            } else {
              // When the route visibility does not match the current user status, the user is redirected to the accoung-pending page
              // console.log("userInfo status", userInfo.status);
              // console.log("Route visibility", route.visibility);
              // The user is redirected to the accoung-pending route

              return (
                <Navigate
                  to="/seller/account-pending"
                  replace
                />
              );
            }
          } else {
            // If the route does not have the visibility property, the user can access the account

            return <Suspense fallback={null}>{children}</Suspense>;
          }
        }
      } else {
        console.log("Here is the user info: ", userInfo);
        return (
          // When there is no user info, the user is not authorized to access the page
          <Navigate
            to="/unauthorized"
            replace
          />
        );
      }
    } else {
      // If the route does not have the role property, the user should be able to access the route
      // The routes without the role property are the public routes

      if (route.ability === "seller") {
        return <Suspense fallback={null}>{children}</Suspense>;
      }
    }
  }
}

export default ProtectRoute;
