import { allNav } from "./allNav";

function getNav(role) {
  const finalNavs = [];

  for (let i = 0; i < allNav.length; i++) {
    if (role === allNav[i].role) {
      finalNavs.push(allNav[i]);
    }
  }

  return finalNavs;
}

export { getNav };
