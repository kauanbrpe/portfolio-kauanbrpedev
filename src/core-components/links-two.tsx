import Text from "../components/text";
import Button from "../components/button";
import { FaInstagram } from "react-icons/fa6";
import { FaGithub } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import Lattes from "../assets/icons/lattes.svg?react"

export default function Links() {
    return (
        <section id="contato" className="bg-black text-white py-10">
            <div className="max-w-5xl mx-auto px-6">
                <Text as="h2" variant="body-md-bold" className="text-center mb-12">
                Você pode me encontrar nas seguintes plataformas:
                </Text>

                <div className="px-4 gap-6 flex flex-wrap justify-center items-center">
                    <a href="https://www.instagram.com/dev.kauanbrpe/" target="_blank" rel="noopener noreferrer" className="m-2">
                        <Button variant="primary" size="medium" icon={FaInstagram}>@dev.kauanbrpe</Button>
                    </a>

                    <a href="https://github.com/kauanbrpe" target="_blank" rel="noopener noreferrer" className="m-2">
                        <Button variant="primary" size="medium" icon={FaGithub}>/kauanbrpe</Button>
                    </a>

                    <a href="https://www.linkedin.com/in/kauanbrpe/" target="_blank" rel="noopener noreferrer" className="m-2">
                        <Button variant="primary" size="medium" icon={FaLinkedinIn}>/kauanbrpe</Button>
                    </a>

                    <a href="mailto:kauanbrpe.dev@hotmail.com" className="m-2">
                        <Button variant="primary" size="medium" icon={MdEmail}>kauanbrpe.dev@hotmail.com</Button>
                    </a>

                    <a href="https://busca-cv-lattes.cnpq.br/curriculo/6860961717611650" target="_blank" rel="noopener noreferrer" className="m-2">
                        <Button variant="primary" size="medium" icon={Lattes}>Lattes</Button>
                    </a>
                </div>
            </div>
        </section>
    )
}