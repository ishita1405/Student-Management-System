import {
 FaGithub,
 FaLinkedin,
 FaHeart,
} from "react-icons/fa";

const Footer = () => {

  return (

<footer className="bg-white border-t">

<div className="max-w-7xl mx-auto py-6 px-8">

<div className="flex flex-col md:flex-row justify-between items-center gap-4">

<div>

<h2 className="font-bold text-xl">

Student Registry

</h2>

<p className="text-gray-500 text-sm">

Official Academic Records Management System

</p>

</div>

<div className="flex items-center gap-5">

<a href="#" className="hover:text-indigo-600">

<FaGithub size={20}/>

</a>

<a href="#" className="hover:text-indigo-600">

<FaLinkedin size={20}/>

</a>

</div>

<div className="flex items-center gap-2 text-sm text-gray-500">

Made with

<FaHeart className="text-red-500"/>

by Ishita Nimje

</div>

</div>

</div>

</footer>

  );

};

export default Footer;