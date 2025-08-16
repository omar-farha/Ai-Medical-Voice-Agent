"use client";
import React, { useState } from "react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import axios from "axios";
import { doctorAgent } from "./DoctorAgentCard";
import { Loader2 } from "lucide-react";
import SuggestDoctorCard from "./SuggestedDoctorCard";
import { useRouter } from "next/navigation";
function AddNewDialogSession({ name }: { name: string }) {
  const [note, setNote] = useState<string>();
  const [loading, setLoading] = useState(false);
  const [suggestDoctors, setSuggestDoctors] = useState<doctorAgent[]>();
  const [selectedDoctor, setSelectedDoctor] = useState<doctorAgent>();
  const router = useRouter();
  const OnClickNext = async () => {
    setLoading(true);
    const result = await axios.post("/api/suggest-ai-doctors", {
      notes: note,
    });

    console.log(result.data);
    setSuggestDoctors(result.data);
    setLoading(false);
  };
  const startConsultation = async () => {
    setLoading(true);
    // Save all Info To The Database
    const result = await axios.post("/api/session-chat", {
      notes: note,
      selectedDoctor: selectedDoctor,
    });
    console.log(result.data);

    if (result.data?.sessionId) {
      console.log(result.data.sessionId);
      //Route new conversation Screen
      router.push("/Dashboard/medical-agent/" + result.data.sessionId);
    }
    setLoading(false);
  };
  return (
    <div>
      <Dialog>
        <DialogTrigger asChild>
          <Button className=" cursor-pointer">{name}</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {!suggestDoctors ? "Add Basic Details" : "Choose your Doctor"}
            </DialogTitle>
            <DialogDescription asChild>
              {!suggestDoctors ? (
                <div className="">
                  <h2>Add Symptoms or Any Other Details</h2>
                  <Textarea
                    placeholder="Add Details here..."
                    className="h-[200px] mt-2 resize-none"
                    onChange={(e) => setNote(e.target.value)}
                  />
                </div>
              ) : (
                // Suggest Doctors
                <div className=" mt-3">
                  <div className="grid grid-cols-2 gap-5">
                    {suggestDoctors.map((doctor, index) => (
                      <SuggestDoctorCard
                        doctorAgent={doctor}
                        key={index}
                        setSelectedDoctor={() => setSelectedDoctor(doctor)}
                        //@ts-ignore
                        selectedDoctor={selectedDoctor}
                      />
                    ))}
                  </div>
                </div>
              )}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose>
              <Button variant={"outline"}>Cancel</Button>
            </DialogClose>

            {!suggestDoctors ? (
              <Button disabled={!note || loading} onClick={() => OnClickNext()}>
                {loading ? <Loader2 className="animate-spin" /> : "Next"}
              </Button>
            ) : (
              <Button
                disabled={loading || !selectedDoctor}
                onClick={() => startConsultation()}
              >
                {loading ? (
                  <Loader2 className="animate-spin" />
                ) : (
                  "Start Consultation"
                )}
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default AddNewDialogSession;
