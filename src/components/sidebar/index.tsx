import Link from "next/dist/client/link"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../ui/tooltip"
import { Avatar, AvatarImage } from "../ui/avatar"
import { Dumbbell, Home, PanelBottom, Users, LogOut } from "lucide-react"
import {  Sheet,  SheetClose,  SheetContent,  SheetDescription,  SheetFooter,  SheetHeader,  SheetTitle,  SheetTrigger,} from "@/components/ui/sheet";
import { Button } from "../ui/button"

export function Sidebar() {
    return (
        <div className="flex w-full flex-col">
            <aside 
        className="fixed inset-y-0 left-0 z-10 w-14 border-r
        bg-background hidden sm:flex flex-col">
            <nav className="flex flex-col items-center gap-4 px-2 py-5">
                <TooltipProvider>
                    <Link 
                        href="#"
                        className="flex h-9 w-9 shrink-0 items-center justify-center 
                        bg-primary text-primary-foreground rounded-full"
                    >
                        <Avatar>
                            <AvatarImage src="https://github.com/shadcn.png" />
                        </Avatar>
                        <span className="sr-only">Dashboard avatar</span>
                    </Link>

                    <Tooltip>
                        <TooltipTrigger asChild>
                        <Link 
                            href="#"
                            className="flex h-9 w-9 shrink-0 items-center justify-center 
                            rounded-lg text-muted-foreground transition-colors hover:text-foreground"
                        >
                            <Home className="h-5 w-5"/>
                            <span className="sr-only">Início</span>
                        </Link>
                        </TooltipTrigger>
                        <TooltipContent side="right">Início</TooltipContent>
                    </Tooltip>

                    <Tooltip>
                        <TooltipTrigger asChild>
                        <Link 
                            href="#"
                            className="flex h-9 w-9 shrink-0 items-center justify-center 
                            rounded-lg text-muted-foreground transition-colors hover:text-foreground"
                        >
                            <Users className="h-5 w-5"/>
                            <span className="sr-only">Adicionar Alunos</span>
                        </Link>
                        </TooltipTrigger>
                        <TooltipContent side="right">Adicionar Alunos</TooltipContent>
                    </Tooltip>

                    <Tooltip>
                        <TooltipTrigger asChild>
                        <Link 
                            href="#"
                            className="flex h-9 w-9 shrink-0 items-center justify-center 
                            rounded-lg text-muted-foreground transition-colors hover:text-foreground"
                        >
                            <Dumbbell className="h-5 w-5"/>
                            <span className="sr-only">Adicionar exercícios</span>
                        </Link>
                        </TooltipTrigger>
                        <TooltipContent side="right">Adicionar exercícios</TooltipContent>
                    </Tooltip>

                </TooltipProvider>
            </nav>
            
            <nav className="mt-auto flex flex-col items-center gap-4 px2 py-5">
                <TooltipProvider>
                    <Tooltip>
                        <TooltipTrigger asChild>
                        <Link 
                            href="#"
                            className="flex h-9 w-9 shrink-0 items-center justify-center 
                            rounded-lg text-muted-foreground transition-colors hover:text-foreground"
                        >
                            <LogOut className="h-5 w-5 text-red-500"/>
                            <span className="sr-only">Sair</span>
                        </Link>
                        </TooltipTrigger>
                        <TooltipContent side="right">Sair</TooltipContent>
                    </Tooltip>
                </TooltipProvider>
            </nav>

        </aside>

            <div className="flex flex-col sm:gap-4 sm:py-4 sm-pl-4">
                <header className="sticky top-0 z-30 flex h-14 items-center px-4 border-b bg-background gap-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent dm:px-6">
                <Sheet>
                    <SheetTrigger asChild>
                        <Button size="icon" variant="outline" className="sm:hidden">
                            <PanelBottom className="w-5 h-5"/>
                            <span className="sr-only">Abrir / Fechar menu</span>
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="left" className="sm:max-w-x">
                        <SheetTitle className="sr-only">Menu</SheetTitle>
                        <nav className="grid gap-6 text-lg font-medium">
                            <Link 
                                href="#"
                                className="flex h-10 w-10 bg-primary rounded-full text-lg 
                                items-center justify-center text-primary-foreground md:text-base
                                gap-2"
                                prefetch={false}
                            >
                                <Avatar className="">
                                    <AvatarImage src="https://github.com/shadcn.png" />
                                </Avatar>
                                <span className="sr-only">Logo</span>
                            </Link>

                            <Link 
                                href="#"
                                className="flex items-center gap-4 px-2.5 text-muted-foreground 
                                hover:text-foreground"
                                prefetch={false}
                            >
                                <Home className="h-5 w-5 transition-all"/>
                                Início
                            </Link>

                            <Link 
                                href="#"
                                className="flex items-center gap-4 px-2.5 text-muted-foreground 
                                hover:text-foreground"
                                prefetch={false}
                            >
                                <Users className="h-5 w-5 transition-all"/>
                                Adicionar Alunos
                            </Link>

                            <Link 
                                href="#"
                                className="flex items-center gap-4 px-2.5 text-muted-foreground 
                                hover:text-foreground"
                                prefetch={false}
                            >
                                <Dumbbell className="h-5 w-5 transition-all"/>
                                Adicionar Exercícios
                            </Link>
                            
                        </nav>
                    </SheetContent>
                </Sheet>
            </header>
        </div>
    </div>
    )
}