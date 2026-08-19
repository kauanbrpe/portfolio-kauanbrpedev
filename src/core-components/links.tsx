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
                <Text as="h2" variant="body-bold-title-pages" className="text-2xl md:text-4xl text-center mb-12">
                Contato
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

                    <a href="mailto:dev@kauanbrpe.com.br" className="m-2">
                        <Button variant="primary" size="medium" icon={MdEmail}>dev@kauanbrpe.com.br</Button>
                    </a>

                    <a href="https://lattes.cnpq.br/6860961717611650" target="_blank" rel="noopener noreferrer" className="m-2">
                        <Button variant="primary" size="medium" icon={Lattes}>Lattes</Button>
                    </a>
                </div>
            </div>
        </section>
    )
}