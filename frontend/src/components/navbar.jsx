import React, { use } from "react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { IoReorderThreeOutline } from "react-icons/io5";
import { useSelector } from "react-redux";

export default function Navbar() {
    const links = [{
        title: "Home",
        link: "/"
    },
    {
        title: "All books",
        link: "/allBooks"
    },
    {
        title: "Cart",
        link: "/cart"
    },
    {
        title: "Profile",
        link: "/profile"
    },
];  
const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
if(isLoggedIn === false){
    links.splice(2,2);
}

const [mobileNav, setMobileNav] = useState("hidden");
return (
    <>
    <nav className="z-50 relative flex bg-zinc-800 text-white px-8 py-2 justify-between items-center">
    <Link to="/" className="flex items-center">
        <img className="h-10 inline mr-2" src="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxITEhUTExIWFhIVFRUWFRcYFxcXFxgYFRgWFhgYFhUYHiggGBolHRcXITEhJSkrLi4uFx8zODMsNygtLisBCgoKDg0OGxAQGy0mICUtLTYtLy0tLi0tLS0tLy0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLf/AABEIAOEA4QMBEQACEQEDEQH/xAAbAAEAAgMBAQAAAAAAAAAAAAAABAUCAwYHAf/EAEQQAAIBAgEIBgUJBwMFAAAAAAABAgMEEQUSITFBUXGRBmGBobHBBxMiMtEjM0JSYnKSsvBDU4KiwuHxFXPSFCRjg+L/xAAbAQEAAgMBAQAAAAAAAAAAAAAAAwQCBQYBB//EADcRAAIBAwEFBAgEBwEAAAAAAAABAgMEESEFEjFBUSJhcZETIzKBobHB0RRS4fAGFSQzNEJy8f/aAAwDAQACEQMRAD8A9xAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB8k8NIBVvLkE8JRktOvQyZUJNaFF39NPEskq1ylSqPCM1nbnofJ6zCVKceKJ6VzSqaRkvr5EswJwAAAAAAAaatzCOuWndrfIr1rujR9uS8OfkZxpylwRHnlOK+i8NpSjtajKajFPVkn4eWCambUgPoAAAAAAAAAAAAAAAAAAAAABW3mWIU55jTeC0tYbdhrrnadKhU9HJMtUrWVSO8mTLa6jUWMX2bSzb3VK4jvU2QTpyg8M+XUtHfyJ2YcNTkbhY7jZQOXqLJUXWKe4tQwyjPKZLyb0tqUWlUxqU+v311p/S4PmQ1rSMtY6M2VntOpB7tTVfH9TubC+p1oKpTkpRe3ya2PqNZKLi8M6GnUjOO9F6EgxMwAarm4jTi5TklFbWYVKkacXKTwjOEJTluxWWc9c5dlUeEPZj/ADP4HO3W1J1Hu09F8X9jZ07JQ1nq/gYUZGpZlJG96U11HsJbskyItMjVs6kurQdtSlmJr6ixIk3FzGC9p4bt74IlUW+BDOpGHtMj0Mp05TUFim8cMduGlpdeGnsZlKm48TGFaM3hE0wJQAAAAAAAAAAAAAAAAaalxFPDFZ2GOGOnkHosmO8t7dzqchlCeNWXHDyOKvp71xN95v6Ed2mjKvdyptOLwaIKEpwlvQeGewpRqLEi0yZlN17eVRrDByjy2951+z6tStBOpjOeRqdpUFbuUU+XzKa5N/A42pwKm4m+wtRRSk2VV3g+p93PYZPKMqeGashZfqWdbOWLptpVIb1vX2lsK9emqiNtaVXTl3cz2KyuoVacalOWdCcVKL3p+HA1TTTwzfRaayj7c1404SnN4RisW+pGMpKKy+BnCEpyUYrVnneUcszuamc8VBe5Hct73yOYu7p15Z5ckdRQtI28Mc+b/fIkWzw633GtI6mpY0qgZVlEkwmYkTRW5Ry9O0pNwSeNTMxenD3sHh2Hb7NUakFnomaLatWpRjvU8ccakLJ2UZ1pZ85Nt7+vduNxupRwjm1UnKopTeX+/Il5Xm4wVSLwlTnCafB4csGQVl2TcWz7eOp1NllujUVNesip1Fog2s7HasCruvGS86sFJRbWXyLIxJAAAAAAAAAAAAAAADkciz9Zd3ld6Upxoxe5QSzsOSJLl7tOMfeUbKKnXq1e/C9xDg86eO+WPfifPqksty65Ova3Y47jVlWeh9p7T1M7dalxkOnm2EPtLO/FLE7LZ0cU4eZo9uTzUqe5fIhXEEbuDZyFRJlPd0txahLqUZw6FFeEjZ7TWCoupY6H2Py4EUjYUjr/AEUZecakrOb0SxnSx2SWmcVxXtdkihcw/wBjcWs/9S19ImV3nRtovRgp1O3HNj3Y8jn9o1tPRrxZ1uxbVYdeXgvq/p5nO2ksOO1+SNE0baoslrbyI2inNFjRZg2VJEuBiQsouldPG2rb45s12OLfdidbsap2Ie9Gl2tDNGXn5FZ0er6jo0snIyeHk6S6jn0pR3wklxweHekRTjmLRtKE8Sizlrm59WqFda6dWOPB6cOaXMgt3luPVFjaUcRjV5xaPXLO5VSCnHU1iVjYp51NwPQAAAAAAAAAAADVdVlCEpvVGLfJYnqWXgxnLdi2+RyHRZONi6j96o6tR9bk3FeCItqz3YTa5L6EWxoNwhnjJ5+Jps/e4JnBy4HUVPZImWqmEJcH36CSkie1jmSOnnTzLalDdCmuUUdzZw3Yxj0SOS2rU3t6XWT+ZTXVQ2sInN1JFVcVUWFFlTfWdSpvFyCyTwOfvY4Hki3TRBsr50K9KstdOpGXYmsVyxXaRTWU0Xqb3WmdFf5R9fcVayeKnUlmP7CebF/hSOKunvVZZPp1nTULeEV0Xx1JNoylLQ9qFxbyK80UZon0qp4oMrSiSY1huETgRryGeqkPr02vFeaN/siWIeDNbfU8prqjkOj1bFLgdcuJwc1lHZW09H66g0W6Muwjl8pUsaFeG2GLX8Es7wRrodmp7zdXEfS2771+p3HQK+z6MVjriucdB5VWJs9s579CD7vlodWRlkAAAAAAAAAAAAoenN16uyqvbJKK/ieHhiTW8c1EUtoz3LeXfp5kWvR9TZ06e6NOHbhi/Bmo2xU9S+9/qbXZlLdcY9EV1l9J9SX65HIz5G5q8iBlJZ0ow+tOEebLFtHMku9fMs0HuxcuibOwyxqil192g7qitWcPfvsxRzl2bGBoapTXbLUClLiVFxUaElksUtCqvGmmRMv0ygvNGJGXY8C7yR83FdRxNz/dl4s+qW2lCHgvkXtu8Ck02zCayWNGoebhWlEnUpnmCvJEmEzFohaM1L24vivPyNnsyWsl4FC8jomcRYR9XWnD6tScezHQdlB5SZwFeG7OUe9nX2c9HZ4f5JTyg9MECvBeunF6pr8ywfma6ut2ozobWW/RRu9GtzgsxvTCbi/B9+J7cLVS6or7OeIzp/lfzPTSubEAAAAAAAAAAAA5Pp18pK2t/wB5Wi2vsrX4lihopS6I1m0O3OnS6y18Ebek1TRBb23y0eZze2p6Qj4v9+Z02zo6ykVtp7je9+Bzc+Jeqe0RLaOfd0I/+Ry/CsfI2WzoZrRXf+pLVe5azfd8zqcqvSuHidlR5nE3z1S7imuC5A1M1kprymuHWTxm0VZUkygvqbWJKpJmUIYKS5kYSL1NFPfaURluBd5HfyUXvRxNz/dl4s+qW2tCHgvkWtCZAkZSiWNBnjRVmiwoyMGitJEqNQwcSFxPs6mp7mvh5lzZ+lV+BUu49j3nJZWWZe1ftOM12pY9+J2NvLNNHB7Qhu15eZ0ljPQuXP8AwWolKk9WjVlDROEt6a5NPzZTu44kmbzZ8swa6Mi9GKnq76tDZKWev4vb82YS7VJPoYUvV3ko/mWf35nrSZWNmfQAAAAAAAAAAAcje/K5VprZQoyl2vFf1Isrs0H3s1cvWX6X5Y/FmHSSpjVS3RXe2zkdrzzXS6L5nXbOjik31ZHpaKa7X3mkftE8tZs1dHI517F/Upzlz0eZutlRzWT6JmV+920fe0X+U5+0+C+J1dL2Tib2XrCkuqpaia6SKuvUWwlRE0VN2/18DNGUTnr+O49ZYplFdMwLcS5yZL5OHA4u4XrZeLPqtmv6eH/K+Rb2qIGZVCxpSPMFWSJMahmoNkTjk3RrHvoMmHoz66zJqFNQqJla6pepkUvS5YXNOX16X5W/ijprN9jBwe1IesT6os8mVcYrs+Bfg9TTLSRvyj7qe6S79HwIbyPYTNrs6eKjj1RV1Z+rvaFTZOKT4xbXhJFelrTlEku+xc0qnfj6fU9ioP2Y8F4FU2hmAAAAAAAAAAADkOjXyl3eVtmdGnHsbb8IlmtpCMTVWHbr1avfjyIOWKuNab68OSwOIvpb1xN9/wAjt7SO7RijZX0QS+z5GtjrI8hrIy6FwxuK8vqwjHm//k6HZEe1J9y+JjtV4owj1b/fxLLKMvalx/sdNT9lHEXTzUZSXbLMCnIp7lkyMMFXc1DJGSRTXsjxk8ChvdpiW4l1kpfJw4HF3H92Xiz6raf48P8AlfIt6LK6R7JEmFTcWIU0uJHudTdBk6MWiRCRlhEbRnFnuMEVWOYNdzK7pj83bVN0pR5pP+lm6s3q0cDtKGVFmeRavs4dTXwNhFnPzWJFpcaYPhjy0+RJcxzSZZs5btaJS5dXydKotcKmHZNfFI19s+3gv7Ug3R3lxTPYMkXHrKFKf1oRfcivJYbRfpTU4KS5omHhmAAAAAAAAAR7+tmU5y+rFvuPYrLSI6s9yDl0Rz3Qilm2rm9dSpOb7MI/0k11Jb/gUdkwat03xk2zn5zz5Y/WljzZwc5bzcn3s7xLcjjoibfPQVafEgorUkdDpOMK80sXKokt3spvT+I6PZ0nClKS6r5EG1FvTpxfJfP/AMJFdVG22o6X1r4l5X1aOm6jTz2bbzbeZa+H2K64t5PWn2YP4FmntTHtR8itU2LF+xPzX2Ki8oSWzHh8NZsqN3SqcH5msuNnXFHVxyuq1RRXbLZURS3Ujxk8EU95tMSzEu8lP5KHA4q5/uy8WfVLT/Hh/wAr5E+Ej2Ecak7RLpMlImSk8Nej9btbJYwlLgilXuqVH237uZuhnP3YN8dHxLEbd82amrthLSEfM3xtKz+jH+Yz/DLqVnterySIXSmhP/o/bSTp1YSTWrB4x26veL1st2Zorzt0/Ag5Bq+KNijn661yX0ZaMN2jloLWN6PijBS3ZZK3KNPOtqsdsVnLjTal5GkpvdmjoriPpKLXcd/6Orz1lnFbYNx7Na8TK4WJlfZs963S6aeR05CXwAAAAAAAACj6Z3GZaz3ywjzZPbxzURrtq1Ny2l34RjQh6mxitsaKx+844vvZUvamIzn4mw2dRwqVPwOTtNM48ceWk4yekWdZU0gyTfyIaaIqKLbofS/7bH61Sb8F5HTWMM0PeyhtOX9RjokWzok7gUt41TteowcDJTK+6sE9hhuksajRy+WMj44taHv+O/jrNhb306ek9V8Slc2FKt2odmXwficPlKlKEnGSwf60rejdRqRqR3ovQ0jpSpy3ZrDKS5YJYlzk5/Jw4HHVl66Xiz6tZL+nh/yvkWFBY6EeolqNRWXwLS1t29XPZ2b+P+S/Stuc/I5W+2u5Nwo6Lr9joMn5HWtrTvestqONDRubbyy7t8mrcZGBKVklsAKbplZr/oq+jVDO/C0/IkpaTRHV1gzg8gbOCNkaKsjoJPBtdfikyzS9krSMbdYylF6pJ4/xLSaavHdqSXedFbS36MW+n6E/0SXeb6yi3p844xfgSXGqjIo7Oe5OpT78/T6HpZVNsAAAAAAAAAcr03bm6FFfTmseDaRat9FKRptq9udKkubJvSqpm0Gt7jHvx8jTbRlig+/B0+zoZrruycpk3TPhFvwXmcvX0iby40gZZS1Pg+/QR0jyhxI0cvXFOjGjRioZudnTazm2237Keha+s29O8cKahHQzdhRqVXVqvOeXuKyrVup6Z3NXsnJLlF4GDuJy4t+ZbjRt4aRgvJfUxg60dKuKqf8AuT+IVWfV+Z64UXxgvJEqjl68p/tFUW6aT71g+8mjXmuOpDPZ9tU4LHgWVt0jpVfZqR9VN6NLxg31S0YdvMsU68ZaPQ11xsyrSW9DtL4+X2K/pFkhVItYYNYuL3f2Nlb1XSlnlzNNcUo1o4fFcH9DzK/puLcZLCSeDXA3SaayjT7rTwy4yd83DgchX/uy8WfVbH/Gh/yvkdNkjJrls4/Dhv6zYWtDdW9LicvtfaXppeipvsr4v7E2/wAvWtp7L+UrL9nDY/ty1R4aX1GwhTlI0DkkUd30yvanzeZQjuilKXbOXkkWoWy5kMq2Ctq3F1PTO7rP/wBk0uSaRMrePQidc+0Kt3B407usn/uTa5NtB28WeK4LmHSq8dGpRrpVYVKc4Z2CjNZ0Wk8YrCS7O0idrhpoyddNNM1dHqb9nHXpRYxhGrrcS7vFhJdcV3Nk9Hg0U08o00p4TT6sOX+TW30cVc9Ub3Z0s0cdGYdGq/qcoTWyUnJcJpT8cTF9qj4EC9XfY/Mv1+h7CmVTbAAAAAAAAAHKXnymUqcdlOLk+yL82i0uzQfeaWp6zaUV+Vff7n3prV9mnHfJy5LDzNBtOXZjHvOx2THMpS7igyZUinJuSWhJY8f7GgrwlPCibS4jJpYRsrVFLVi+5d/wM6VlVlyIPSRprtP6/I1xsXLW0uCxfN6O42dPZ35mRS2jFeys+P7+ps/0pfWlzS8ET/hKUSL+YVZcl+/E1zydh9Kf4mYulBcD1XdR9PJEapZ9fNJ9+GI9FAkV7URCusmpr9YGLt88C3S2q4vto12V/Og1TrYui9Ck9Lhwf1erYZ06kqT3ZcDO5taV5F1aDW9zXXx7yn6f5JwSrxww0KTWpp+7Lvw7VuN5Z1c9jyOQu6WHveZr6MWjqKGG5Jcf7eaNTTpb9eTfBNnXXl56Cwpwj7UkvLGv2JeXcvSxdpZ6M3RVrR0YbHGEtmG2XI3EIL2pcDkZN8EVVlklR1rF79S+L7jN3GPZRj6LPEtrex6l2RXi8WRutN8z30cOhYU7P7U/xMx3pdT3dj0XkZTsF+km+bRkq1RcGzF0oPkjTK1w2J818fAmjdzXtEFSzjL2Xg22tanF+0pR683FfyYvuLCuISNdWsqqWmpJyjXhLMcJqWGcng9+GtbNRZovLKPo5QWJENPU9z8f8FbaEdIs2ezJayj4Ea+qZl3SqbJRSfGEnj3S7ivQ7UXEbQ9XVp1ejPZcnVM6lB9XhoKhtySAAAAAAAADg+hVzKteXlaUsYRebDVoUpSevXglFFejWnNyTeiNvtPZ9tbwpThBKpJdp83ouPvN2Wrn1s8forRHRs38WVK0o1ZargQ0N6ktHxKx0zCKS4IklOUuLN9CiZqRG0TnKEFjOcYLfJqK7z3fPFTcnhLJW3PSmxhodxGT+xGU+9LDvMXPJbp7PuJcIeehWV+m9psjWl15kV4yTI3ktx2VX548yJLppbv9jWXZD/keLJI9k1ccV8TOHSa0l9Nwf24Nd6xRJGWCtU2bcR5Z8CdBU6sdDjOD3NNc0TOMZrDKUZVbeeVlMiVbN+qnbT0wlGXqZPZvg+GtcHuPaEnSmk/cS3u5dU3WisP/AGXyfv4FHYznTtKdOn7NevFrO/dw0Oc+OlRXW1uLlGCW9Lq2Ub6s6k4r8sUvh9zda2FOlBRilGEdrwXa3vJG3J6lRaGCyrbJ/OZ33Iyl34YPmZKnJ8iGdzSjxZup5eoLVTrP+GC8Zkit5sgltCiuZLpdI7fbGrHjCL/LJnjoTC2hQfP4EmOXLWX7XN+9GUe9rDvMXSmuRLG7oy4SJEMyfuTjL7sk/BkbTXEnUk+BorW3UD00qk95kpSXBmMoRl7STNsaejD4fA9lUlLRtmMaUIPMUl7ir6QwajTlthUwfCSa8cCS3eJFLadPeoPuPVOh156y3jvSXf8A3xIqkd2TRbt6npKUZdUi9MCYAAAAAAh5YuPV0Ks9sacmuODw7zCbxFsmtqfpK0Y9Wjy7o5lyFtb1KcoVM+pUcpYRWDiklFYya3M1iniDiuZ1m0LGpc14yi1hLC15+R9r9K4P3aTx+1KC/K5EeWRR2NP/AGkvcn9cEb/VLyp83Q1/Vp1J97wXcZpTfBGf8vtaft1Pil9z7/pGVav0ayW72aS8n3mSpVHyMlU2ZS5p+bMYeje8m86UI52+dTF89JmreoZfzqyhos+5f+E2j6MLnbOiuEpv+gy/Cz6ojf8AENsuEZeS+5Kh6Mau2tT5Sfke/hJdSN/xFT5QfwE/RlV2Vqb45y/pY/CS6oL+IqXOD+BW3vo5u4rQoT+7LH8yizB21RFmnt21nxyvFfbJytzYV7WeKU6U11NY4b09a4kWsXroXZQoXUNMSR0+QMvxuV6mrhCv9F/Rk1p0bnvW4nU99YfE567sZWst+Osefh++fUqMpXsbfGUljN+xCG3NhikupYuTx+0bKCckjnas1DLZV2mT611JSqYy06F9GL3RW/my9CkorLNBdXs5vdidlk/oDXa+bzfvaO56e49danEgjY3VXVrHjp+paw9HdbDTUpp8ZP8ApMfxUehKtkVnxkviJejqr+9p/wA3/Efi49DL+T1fzr4kat6ObnZKi196SfLM8x+Kh0PP5VcLg18fsV9x6Pbpfsoy+7OPngZfiKTPP5fdR1WPczRLIOUaeqnXSW75RctJ56iRInfU+T+DNFSvdU/fp/ipzh3rR3GP4em+DJFf14e3D4NH2jl1bYfhmn3NIxdo+TJI7Wh/tFmGVcowq0pQUKim8M3FRwxTT0tSELecZJnlbaFGpTcddf31Ow9H184pRerFxfa8V4kdzHEybZc96gl0bR6CVzYgAAAAAGFalGUXGSTjJNNPU09aPGs6M9jJxaa4op6HRGxi8VbQb+1jL8zZGqFNci9Pad3LR1H8vkWdvYUoe5ShH7sYrwRmopcEVJ1qk/ak37yQZEYAAAAAAAABEynk2lXg4VYKUXzXXF60zGUFJYZNQuKlCe/TeGeI9OOi07Kqmm/VzeNOelaVpwb2TXfrXVrqtN033HZWV7TvaTzo1xX18CtyTkGveXCc3nVKj7UutL3Y9Zv6cFCCcj5fdVnVryp09dXjuWeZ7rkHINK2glGKc8MHLDuW5fplepVc/AvW1pCitNXzf74FsRloAAAAAAAAAjV7ClP36UJcYxfij1NoxcYviivr9FbKel21PHqWb+XAzVWa4MhlaUZcYokWuRLemoxp01FR1YY46dOlvX2mMpOTyySnShTjuwWEWJiSAAAAAAAAAAAAAAAAAAAAAAA03drTqxcKkIzg9cZJSXJnjSawzOE5Qe9F4fcarHJlCjj6qlCGOvNik3xZk5N8SGNOEcuKxklnhmAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/2Q==" alt="logo"/>
        <h1 className="text-2xl font-semibold">BookHeaven</h1>
    </Link>
    <div className="nav-links-bookheaven block md:flex items-center gap-4">
        <div className="hidden md:flex gap-4">
            {
            links.map((items,i) => (
            <Link to={items.link} className="hover:text-blue-500 transition-all duration-300" key={i}>{items.title}</Link>
            ))
        }
        </div>
        <div className="hidden md:flex gap-4">
            <Link to="/login" className="px-4 py-1 border border-blue-500 rounded hover:bg-white hover:text-zinc-800 transition-all duration-300">LogIn</Link>
            <Link to="/signup" className="px-4 py-1 bg-blue-500 rounded hover:bg-white hover:text-zinc-800 transition-all duration-300">SignUp</Link>
        </div>
        <button className="block md:hidden text-white text-2xl hover:text-zinc-400" onClick={() => {mobileNav === "hidden" ? setMobileNav("block") : setMobileNav("hidden")}}>
            <IoReorderThreeOutline />
        </button>
    </div>
    </nav>
    <div className={`${mobileNav} bg-zinc-800 h-screen absolute top-0 left-0 z-40 w-full flex flex-col items-center justify-center`}>{
        links.map((items,i) => (
            <Link to={items.link} className="text-white text-4xl font-semibold mb-8 hover:text-blue-500 transition-all duration-300" key={i}
            onClick={() => {mobileNav === "hidden" ? setMobileNav("block") : setMobileNav("hidden")}}>{items.title}</Link>
            ))  
        }
         <Link to="/login" className="px-7 mb-8 text-3xl font-semibold py-2 border border-blue-500 rounded text-white hover:bg-white hover:text-zinc-800 transition-all duration-300">LogIn</Link>
            <Link to="/signup" className="px-7 mb-8 text-3xl font-semibold py-2 bg-blue-500 rounded hover:bg-white hover:text-zinc-800 transition-all duration-300">SignUp</Link>
    </div>
    </>
  
  );
};
