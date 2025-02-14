import React from "react";
import profile from "../Images/profilePic.jpg";
import Logo from "../Images/Logo.jpg";
import { Button } from "flowbite-react";
import { Card } from "flowbite-react";
import { Avatar, Dropdown, Navbar } from "flowbite-react";
import { MdOutlineFileDownload } from "react-icons/md";
import styles from "../CSS/Profile.module.scss";
import { Modal, Select } from "flowbite-react";
import { useState } from "react";



export default function ProfilePage() {
  //  const [openModal, setOpenModal] = useState(true);
  //  const [modalSize, setModalSize] = useState < string > "md";
  return (
    <>
      <nav
        className={`flex  py-2 items-center justify-between ${styles.profile_nav} `}
      >
        <div className="flex justify-between items-center">
          <i className={`fa-solid fa-bars  px-3 ${styles.profile_nav_i} `}></i>

          <span className="flex self-center justify-self-end whitespace-nowrap text-xl font-semibold dark:text-white">
            Profile
          </span>
        </div>
        <div className=" md:order-2 flex justify-between px-2 drop">
          <img
            src={profile}
            alt="profilePic"
            className="rounded-full w-10 h-10"
          />
          <Dropdown arrowIcon={true} inline className="px-2">
            <Dropdown.Item className="rounded-sm justify-center">
              <a href="/profile">Profile</a>
            </Dropdown.Item>
            <Dropdown.Divider />
            <Dropdown.Item className="rounded-sm">
              <a href="/signin">Sign out</a>
            </Dropdown.Item>
          </Dropdown>
          {/* <Navbar.Toggle /> */}
        </div>
      </nav>
      <section className="grid grid-cols-4 ">
        <div className="col-span-1 p-2">
          <img
            src={profile}
            alt="profilePic"
            className="rounded-full object-cover w-60 h-60 place-self-center"
          />
          <div className="flex flex-col items-center ">
            <p>Neama Muhammed</p>
            <span>Front-end develober</span>
          </div>
          <p className={`place-self-center ${styles.connections} `}>
            77 Connections
          </p>
          <Button pill className={`place-self-center ${styles.profile_Button}`}>
          <Button  pill className={`place-self-center ${styles.profbtn}`}>
            Edit Profile
          </Button>
          <Card className=" mt-2">
            <div className=" flex items-center justify-between">
              <h5 className={`text-xl font-bold leading-none text-gray-900 dark:text-white ${styles.profile_h5}`}>
                Skills
              </h5>
              <a
                href="#"
                className={`text-sm font-medium text-cyan-600 hover:underline dark:text-cyan-500 ${styles.profile_a}`}
              >
                View all
              </a>
            </div>
            <div className="flow-root">
              <ul className="divide-y divide-gray-200 dark:divide-gray-700">
                <li className="py-2 sm:py-4">
                  <div className="flex items-center space-x-4">
                    <div className="shrink-0"></div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-gray-900 dark:text-white">
                        Javascript
                      </p>
                    </div>
                  </div>
                </li>
                <li className="py-2 sm:py-4">
                  <div className="flex items-center space-x-4">
                    <div className="shrink-0"></div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-gray-900 dark:text-white">
                        Css
                      </p>
                    </div>
                  </div>
                </li>
                <li className="py-2 sm:py-4">
                  <div className="flex items-center space-x-4">
                    <div className="shrink-0"></div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-gray-900 dark:text-white">
                        Html
                      </p>
                    </div>
                  </div>
                </li>
              </ul>
            </div>
          </Card>
        </div>
        <div className="col-span-2 px-4">
          {" "}
          <Card className=" mt-4">
            <div className="mb-4 flex items-center justify-between">
              <h5 className={`text-xl font-bold leading-none text-gray-900 dark:text-white ${styles.profile_h5}`}>
                About me
              </h5>
            </div>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Illum,
              harum dignissimos, nostrum ad aliquam Lorem ipsum dolor sit amet,
              consectetur adipisicing elit. Consequuntur commodi corporis quia
              inventore possimus id a cum est eaque fugit. Lorem ipsum dolor
              sit, amet consectetur adipisicing elit. Cumque ratione rem in
              consectetur enim quia a, temporibus ducimus vel dolorem. Lorem
              ipsum, dolor sit amet consectetur adipisicing elit. Omnis, atque.
            </p>
          </Card>
          <div className="px-10">
            <Card className=" mt-9">
              <div className="mb-4 flex items-center justify-between">
                <h5 className={`text-xl font-bold leading-none text-gray-900 dark:text-white ${styles.profile_h5}`}>
                  Experience
                </h5>
                <a
                  href="#"
                  className={`text-sm font-medium text-cyan-600 hover:underline dark:text-cyan-500 ${styles.profile_a}`}
                >
                  View all
                </a>
              </div>
              <ul className="grid grid-cols-2">
                <li className="py-3 sm:py-4">
                  <div className="flex items-center space-x-4">
                    <div className="shrink-0">
                      <img
                        alt="logo of company"
                        src={Logo}
                        className="rounded-full h-10 w-10"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-gray-900 dark:text-white">
                        Route
                      </p>
                      <p className="truncate text-sm text-gray-500 dark:text-gray-400">
                        2020-2025
                      </p>
                      <p className="truncate text-sm text-gray-500 dark:text-gray-400">
                        trainee
                      </p>
                    </div>
                  </div>
                </li>
                <li className="py-3 sm:py-4">
                  <div className="flex items-center space-x-4">
                    <div className="shrink-0">
                      <img
                        alt="logo of company"
                        src={Logo}
                        className="rounded-full h-10 w-10"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-gray-900 dark:text-white">
                        Route
                      </p>
                      <p className="truncate text-sm text-gray-500 dark:text-gray-400">
                        2020-2025
                      </p>
                      <p className="truncate text-sm text-gray-500 dark:text-gray-400">
                        trainee
                      </p>
                    </div>
                  </div>
                </li>
                <li className="py-3 sm:py-4">
                  <div className="flex items-center space-x-4">
                    <div className="shrink-0">
                      <img
                        alt="logo of company"
                        src={Logo}
                        className="rounded-full h-10 w-10"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-gray-900 dark:text-white">
                        Route
                      </p>
                      <p className="truncate text-sm text-gray-500 dark:text-gray-400">
                        2020-2025
                      </p>
                      <p className="truncate text-sm text-gray-500 dark:text-gray-400">
                        trainee
                      </p>
                    </div>
                  </div>
                </li>
                <li className="py-3 sm:py-4">
                  <div className="flex items-center space-x-4">
                    <div className="shrink-0">
                      <img
                        alt="logo of company"
                        src={Logo}
                        className="rounded-full h-10 w-10"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-gray-900 dark:text-white">
                        Route
                      </p>
                      <p className="truncate text-sm text-gray-500 dark:text-gray-400">
                        2020-2025
                      </p>
                      <p className="truncate text-sm text-gray-500 dark:text-gray-400">
                        trainee
                      </p>
                    </div>
                  </div>
                </li>
              </ul>
            </Card>
          </div>
        </div>
        <div className="col-span-1 px-4">
          <Card className=" mt-3">
            <h5 className={`text-xl font-bold leading-none text-gray-900 dark:text-white ${styles.profile_h5}`}>
              Personal Information
            </h5>

            <ul>
              <li className="py-2  flex">
                <i
                  class={`fa-brands fa-google pr-2 ${styles.profile_li_i}`}
                ></i>
                <div className="flex items-center space-x-4">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-gray-900 dark:text-white">
                      Route
                    </p>
                  </div>
                </div>
              </li>
              <li className="py-2  flex">
                <i
                  className={`fa-regular fa-calendar-days pr-2 ${styles.profile_li_i}`}
                ></i>{" "}
                <div className="flex items-center space-x-4">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-gray-900 dark:text-white">
                      Route
                    </p>
                  </div>
                </div>
              </li>
              <li className="py-2  flex">
                <i class={`fa-solid fa-phone pr-2 ${styles.profile_li_i}`}></i>{" "}
                <div className="flex items-center space-x-4">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-gray-900 dark:text-white">
                      Route
                    </p>
                  </div>
                </div>
              </li>
              <li className="py-2  flex">
                <i
                  class={`fa-solid fa-location-dot pr-2 ${styles.profile_li_i}`}
                ></i>{" "}
                <div className="flex items-center space-x-4">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-gray-900 dark:text-white">
                      Route
                    </p>
                  </div>
                </div>
              </li>
            </ul>
          </Card>
          <Card className=" mt-4">
            <div className="mb-4 flex items-center justify-between">
              <h5 className={`text-xl font-bold leading-none text-gray-900 dark:text-white ${styles.profile_h5}`}>
                Links
              </h5>
              <a
                href="#"
                className={`text-sm font-medium text-cyan-600 hover:underline dark:text-cyan-500 ${styles.profile_a}`}
              >
                View all
              </a>
            </div>
            <ul>
              {" "}
              <li className="py-2  flex">
                <i
                  class={`fa-brands fa-linkedin pr-2 ${styles.profile_li_i}`}
                ></i>{" "}
                <div className="flex items-center space-x-4">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-gray-900 dark:text-white">
                      LinkedIn
                    </p>
                  </div>
                </div>
              </li>
              <li className="py-2  flex">
                <i
                  class={`fa-brands fa-square-github pr-2 ${styles.profile_li_i}`}
                ></i>{" "}
                <div className="flex items-center space-x-4">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-gray-900 dark:text-white">
                      Github
                    </p>
                  </div>
                </div>
              </li>
            </ul>
          </Card>
          <Card className=" mt-4">
            <div className="mb-4 flex items-center justify-between">
              <h5 className={`text-xl font-bold leading-none text-gray-900 dark:text-white ${styles.profile_h5}`}>
                Resume
              </h5>
            </div>
            <ul>
              {" "}
              <li className="py-2  flex">
                <i class={`fa-regular fa-eye pr-2 ${styles.profile_li_i}`}></i>{" "}
                <div className="flex items-center space-x-4">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-gray-900 dark:text-white">
                      Preview
                    </p>
                  </div>
                </div>
              </li>
              <li className="py-2  flex">
                <i
                  class={`fa-solid fa-download pr-2 ${styles.profile_li_i}`}
                ></i>{" "}
                <div className="flex items-center space-x-4">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-gray-900 dark:text-white">
                      Download
                    </p>
                  </div>
                </div>
              </li>
            </ul>
          </Card>
        </div>
        {/* <div className="flex flex-wrap gap-4">
          <div className="w-40">
            <Select
              defaultValue="md"
              onChange={(event) => setModalSize(event.target.value)}
            >
              <option value="sm">sm</option>
              <option value="md">md</option>
              <option value="lg">lg</option>
              <option value="xl">xl</option>
              <option value="2xl">2xl</option>
              <option value="3xl">3xl</option>
              <option value="4xl">4xl</option>
              <option value="5xl">5xl</option>
              <option value="6xl">6xl</option>
              <option value="7xl">7xl</option>
            </Select>
          </div>
          <Button onClick={() => setOpenModal(true)}>Toggle modal</Button>
        </div>
        <Modal
          show={openModal}
          size={modalSize}
          onClose={() => setOpenModal(false)}
        >
          <Modal.Header>Small modal</Modal.Header>
          <Modal.Body>
            <div className="space-y-6 p-6">
              <p className="text-base leading-relaxed text-gray-500 dark:text-gray-400">
                With less than a month to go before the European Union enacts
                new consumer privacy laws for its citizens, companies around the
                world are updating their terms of service agreements to comply.
              </p>
              <p className="text-base leading-relaxed text-gray-500 dark:text-gray-400">
                The European Union’s General Data Protection Regulation
                (G.D.P.R.) goes into effect on May 25 and is meant to ensure a
                common set of data rights in the European Union. It requires
                organizations to notify users as soon as possible of high-risk
                data breaches that could personally affect them.
              </p>
            </div>
          </Modal.Body>
          <Modal.Footer>
            <Button onClick={() => setOpenModal(false)}>I accept</Button>
            <Button color="gray" onClick={() => setOpenModal(false)}>
              Decline
            </Button>
          </Modal.Footer>
        </Modal> */}
      </section>
    </>
  );
}
