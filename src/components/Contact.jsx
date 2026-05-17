import React from 'react'

const Contact = () => {
    return (
        <section id="contact">
            <div>
                <h1>Contact Me</h1>
                <form>
                    <div>
                        <div>
                            <label>Name</label>
                            <input type="text" name="name" placeholder="Jane Doe" />
                        </div>

                        <div>
                            <label>Email</label>
                            <input type="email" name="email" placeholder="jane@example.com" />
                        </div>
                    </div>
                    <div>
                        <div>                        <label>Message</label>
                            <textarea name="message" placeholder="Your message..." rows="4"></textarea></div>
                        <button type="submit">Send Message</button>
                    </div>
                </form>
            </div>
        </section>
    )
}

export default Contact