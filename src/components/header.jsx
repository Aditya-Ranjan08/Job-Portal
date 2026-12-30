import { useEffect, useState } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import { UserButton, SignIn, useUser } from "@clerk/react";
import { Button } from "./ui/button";
import { BriefcaseBusiness, Heart, LayoutDashboard, PenBox } from "lucide-react";

const Header = () => {
  const [showSignIn, setShowSignIn] = useState(false);
  const [search, setSearch] = useSearchParams();
  const location = useLocation();

  const { isSignedIn, user } = useUser();

  useEffect(() => {
    if (search.get("sign-in")) setShowSignIn(true);
  }, [search]);

  const closeSignIn = () => {
    setShowSignIn(false);
    setSearch({});
  };

  const openSignIn = () => {
    const returnTo = `${location.pathname}${location.search}${location.hash}`;
    setSearch({ "sign-in": "true", redirect_url: returnTo });
    setShowSignIn(true);
  };

  return (
    <>
      <nav className="py-4 flex justify-between items-center">
        <Link to="/">
          <img src="/logo.png" className="h-20" alt="Hirrd Logo" />
        </Link>

        <div className="flex gap-8 items-center">
          {/* User NOT logged in */}
          {isSignedIn !== true && (
            <Button variant="outline" onClick={openSignIn}>Login</Button>
          )}

          {/* User logged in */}
          {isSignedIn && (
            <>
              {user?.unsafeMetadata?.role === "recruiter" && (
                <Link to="/post-job">
                  <Button variant="destructive" className="rounded-full">
                    <PenBox size={20} className="mr-2" />
                    Post a Job
                  </Button>
                </Link>
              )}

              <UserButton
                afterSignOutUrl="/"
                appearance={{
                  elements: {
                    avatarBox: "w-10 h-10",
                  },
                }}
              >
                <UserButton.MenuItems>
                  <UserButton.Link
                    label="Dashboard"
                    labelIcon={<LayoutDashboard size={15} />}
                    
                     href="/"
                    
                  />

                  <UserButton.Link
                    label="My Jobs"
                    labelIcon={<BriefcaseBusiness size={15} />}
                    href="/my-jobs"
                  />
                  <UserButton.Link
                    label="Saved Jobs"
                    labelIcon={<Heart size={15} />}
                    href="/saved-jobs"
                  />
                  <UserButton.Action label="manageAccount" />
                </UserButton.MenuItems>
              </UserButton>
            </>
          )}
        </div>
      </nav>

      {showSignIn && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/70 p-4"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeSignIn();
          }}
        >
          <SignIn
            routing="hash"
            forceRedirectUrl={search.get("redirect_url") || "/onboarding"}
            fallbackRedirectUrl={search.get("redirect_url") || "/onboarding"}
          />
        </div>
      )}

    </>
  );
};

export default Header;
