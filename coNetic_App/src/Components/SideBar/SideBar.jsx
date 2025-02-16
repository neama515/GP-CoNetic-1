import React from "react";
import { Button, Drawer } from "flowbite-react";
import { useState } from "react";
import styles from "../../CSS/Profile.module.scss";
import { ListGroup } from "flowbite-react";

export default function SideBar() {
  const [isOpen, setIsOpen] = useState(false);

  const handleClose = () => setIsOpen(false);

  return (
    <div>
      <div className="">
        <i
          onClick={() => setIsOpen(true)}
          className={`fa-solid fa-bars  px-3 ${styles.profile_nav_i}  cursor-pointer`}
        ></i>
      </div>
      <Drawer open={isOpen} onClose={handleClose}>
        <Drawer.Header title="CoNetic" />
        <Drawer.Items>
          <div className="flex justify-center">
            <ListGroup className="w-48">
              <ListGroup.Item>Profile</ListGroup.Item>
              <ListGroup.Item>Settings</ListGroup.Item>
              <ListGroup.Item>Messages</ListGroup.Item>
              <ListGroup.Item disabled>Download</ListGroup.Item>
            </ListGroup>
          </div>
        </Drawer.Items>
      </Drawer>
    </div>
  );
}
